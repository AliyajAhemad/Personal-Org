public class InputFileUploadController {
     @AuraEnabled
    public static String uploadFile(
        String filename, String base64Content
    ) {
        ContentVersion objContentVersion = new ContentVersion();
        base64Content = EncodingUtil.urlDecode(
            base64Content, 
            'UTF-8'
        );
        objContentVersion.VersionData = EncodingUtil.base64Decode( 
            base64Content 
        );
        objContentVersion.Title = filename;
        objContentVersion.PathOnClient = filename;
        try {
            
            insert objContentVersion;
            
        } catch( DMLException e ) {
            
            System.debug(
                'Error while uploading the file ' +
                e.getMessage()
            );
            return e.getMessage();
            
        }        
        ContentDocumentLink objContentDocumentLink = new ContentDocumentLink();
        objContentDocumentLink.ContentDocumentId = [
            SELECT ContentDocumentId 
            FROM ContentVersion 
            WHERE Id =: objContentVersion.Id
        ].ContentDocumentId;
        objContentDocumentLink.ShareType = 'V';
        try {
            
            insert objContentDocumentLink;
            
        } catch( DMLException e ) {
            
            System.debug(
                'Error while uploading the file ' +
                e.getMessage()
            );
            return e.getMessage();
            
        }
        
        return 'File Uploaded Successfully';
        
    }
}
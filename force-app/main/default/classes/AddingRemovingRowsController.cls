public class AddingRemovingRowsController {
    @AuraEnabled
    public static String updateAccts( List < Account > listAccts ) {
        
        try {
           
            insert listAccts;
            return 'Successful';
            
        } catch ( Exception e ) {
            
            throw new AuraHandledException( e.getMessage() );
            
        }
        
    }
}
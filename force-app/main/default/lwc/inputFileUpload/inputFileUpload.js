import { LightningElement } from 'lwc';
import uploadFile from '@salesforce/apex/InputFileUploadController.uploadFile';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
export default class InputFileUpload extends LightningElement {

    fileName;
    fileInformation;

    handleFileUpload( event ) {

        let selectedFile = event.target.files[ 0 ];
        this.fileName = selectedFile.name;
        let reader = new FileReader();
        reader.onload = () => {
            let fileContent = reader.result.split( 
                ',' 
            )[ 1 ];
            this.fileInformation = {
                'fileName': selectedFile.name,
                'fileContent': fileContent
            }
        }
        reader.readAsDataURL( 
            selectedFile 
        );

    }

    submitFile() {

        let fileName = this.fileInformation.fileName;
        let fileContent = this.fileInformation.fileContent;
        console.log(
            'File Name is',
            fileName
        );

        uploadFile( { 
            filename: fileName, 
            base64Content: encodeURIComponent( 
                fileContent 
            )
        } ).then( result => {
            this.fileName = null;
            const toastEvent = new ShowToastEvent( {
                title: 'File Uploaded', 
                message: 'File Uploaded Successfully!!!', 
                variant:"success"
            } )
            this.dispatchEvent( toastEvent );
        } );

    }

}
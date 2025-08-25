import { LightningElement, api, wire } from 'lwc';
import { CloseActionScreenEvent } from 'lightning/actions';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import fetchRelatedFiles from '@salesforce/apex/SelectedFileDownloaderController.fetchRelatedFiles';  
import { NavigationMixin } from 'lightning/navigation';

export default class SelectedFileDownloader extends NavigationMixin ( 
    LightningElement 
) {

    @api recordId;
    selectedFileIds = [];
    files = [];
    columns = [  
        { label: 'Name', fieldName: 'documentName' },
    ];  

    @wire( fetchRelatedFiles, {
        strRecordId: '$recordId',
    } )
    wiredRecord( { error, data } ) {   

            if ( data ) {  
                
                console.log( 
                    'data is', 
                    JSON.stringify( data ) 
                );

                if ( data.length > 0 ) {

                    this.files = data;

                } else {

                    this.dispatchEvent(
                        new ShowToastEvent({
                            title: 'File(s) Download',
                            message: 'Check whether File(s) are attached!!!',
                            variant: 'error'
                        }),
                    );

                }
    
            } else if ( error ) {  

                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'File(s) Download Failed',
                        message: 'System Error Occurred',
                        variant: 'error'
                    }),
                );
    
            } 

    }

    handleRowSelection( event ) {

        const selectedRows = event.detail.selectedRows;
        this.selectedFileIds = [];

        for ( let i = 0; i < selectedRows.length; i++ ) {

            this.selectedFileIds.push( selectedRows[ i ].documentId );

        }

    }

    downloadFiles(){

        let filesDownloadUrl = '/sfc/servlet.shepherd/version/download';

        this.selectedFileIds.forEach( item => {
            filesDownloadUrl += '/' + item
        });

        console.log( 
            'filesDownloadUrl is', 
            filesDownloadUrl 
        );

        this[ NavigationMixin.Navigate ]( {
            type: 'standard__webPage',
            attributes: {
                url: filesDownloadUrl
            }
        }, false );

        this.dispatchEvent(
            new ShowToastEvent( {
                title: 'File(s) Download',
                message: 'File(s) Downloaded Successfully!!!',
                variant: 'success'
            } ),
        );

        /*
            Closing the dialog after 3 seconds
        */
        setTimeout( () => {
            this.closeQuickActionDialog();
        }, 3000 );

    }

    closeQuickActionDialog() {
        
        console.log( 
            'Inside Close Method' 
        );
        this.dispatchEvent( 
            new CloseActionScreenEvent() 
        );

    }

}
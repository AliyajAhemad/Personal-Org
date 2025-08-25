import { LightningElement, wire } from 'lwc';
import fetchAccounts from '@salesforce/apex/FixedHeaderDatatableController.fetchAccounts';
export default class FixedHeaderDatatable extends LightningElement {

    accounts;
    error;

    columns = [  
        { label: 'Name', fieldName: 'Name' },
        { label: 'Industry', fieldName: 'Industry' },
        { label: 'Account Number', fieldName: 'AccountNumber' },
        { label: 'Type', fieldName: 'Type' }
    ];  

    @wire( fetchAccounts )  
    wiredAccount( { error, data } ) {

        if ( data ) {

            this.accounts = data;
            this.error = undefined;

        } else if ( error ) {

            this.error = error;
            this.accounts = undefined;
            console.log( 
                'Error occurred',
                JSON.stringify( error )
            );

        }

    }

}
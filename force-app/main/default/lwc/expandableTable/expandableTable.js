import { LightningElement, wire } from 'lwc';
import fetchAccounts from '@salesforce/apex/ExpandableTableController.fetchAccounts';

export default class ExpandableTable extends LightningElement {

    records;
    error;

    @wire( fetchAccounts )  
    wiredAccount( { error, data } ) {

        if (data) {

            console.log( 'Fetched Data ' + JSON.stringify( data ) );
            this.records = data;

        } else if ( error ) {

            this.error = error;
            this.records = undefined;

        }

    }  

    hideAndShow( event ) {

        let indx = event.target.dataset.recordId;
        console.log( 'Index is ' + indx );

        if ( this.records ) {

            let recs =  JSON.parse( JSON.stringify( this.records ) );
            let currVal = recs[ indx ].hideBool;
            console.log( 'Current Val ' + currVal );
            recs[ indx ].hideBool = !currVal;
            this.records = recs;
            console.log( 'After Change ' + this.records[ indx ].hideBool );

        }

    }

    expandAll() {

        if ( this.records ) {

            let recs =  JSON.parse( JSON.stringify( this.records ) );

            for ( let rec of recs ) {
                rec.hideBool = false;
            }

            this.records = recs;

        }

    }

    collapseAll() {

        if ( this.records ) {

            let recs =  JSON.parse( JSON.stringify( this.records ) );

            for ( let rec of recs ) {
                rec.hideBool = true;
            }

            this.records = recs;

        }

    }

}
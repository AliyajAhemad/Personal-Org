import { LightningElement, wire, api } from 'lwc';
import { getRelatedListCount } from 'lightning/uiRelatedListApi';

export default class NumberOfRelatedRecords extends LightningElement {

    @api recordId;
    recordCount;

    @wire( getRelatedListCount, {

        parentRecordId: '$recordId',
        relatedListId: 'Contacts'

    })
    listInfo( { error, data } ) {

        if ( data ) {

            console.log( 'Data is ' + JSON.stringify( data ) );
            this.recordCount = data.count;

        } else if ( error ) {
            
            console.log( 'Error occured', JSON.stringify( error ) );

        }

    }

}
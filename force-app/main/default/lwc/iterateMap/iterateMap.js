import { LightningElement, wire } from 'lwc';  
import fetchMapData from '@salesforce/apex/IterateMapController.fetchMapData';  
 
export default class IterateMap extends LightningElement {  

    mapRecords;
    error;
 
    @wire( fetchMapData )  
    wiredMapData( { error, data } ) {

        if ( data ) {

            for ( let key in data ) {

                let tempRec = { value : data[ key ], key : key };

                if ( this.mapRecords ) {

                    this.mapRecords = [ ...this.mapRecords, tempRec ];
        
                } else {
        
                    this.mapRecords = [ tempRec ];
        
                }

            }

            console.log(
                'Records are ',
                JSON.stringify( this.mapRecords )
            );

            this.error = undefined;

        } else if ( error ) {

            console.log(
                'Error is ',
                JSON.stringify( error )
            );
            this.error = JSON.stringify( error );
            this.records = undefined;

        }

    }  
 
}
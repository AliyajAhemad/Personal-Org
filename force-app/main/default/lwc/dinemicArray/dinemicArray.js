import { LightningElement } from 'lwc';


export default class DinemicArray extends LightningElement {
    
    listRecords;
    i = 0;
    columns = [   
        { label: 'Id', fieldName: 'Id' },
        { label: 'Test 1', fieldName: 'Test1' },
        { label: 'Test 2', fieldName: 'Test2' }
    ];

    handleAddToArray() {

        let newEntry = {
            'Id' : this.i,
            'Test1' : 'Test1 Val ' + this.i,
            'Test2' : 'Test2 Val ' + this.i      
        };

        if ( this.listRecords ) {

            this.listRecords = [ ...this.listRecords, newEntry ];

        } else {

            this.listRecords = [ newEntry ];

        }

        this.i++;

    }

}
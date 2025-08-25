import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class ViewReport extends NavigationMixin( LightningElement ) {

    viewReport( event ) {
        
        this[ NavigationMixin.Navigate ]({
            type: 'standard__recordPage',
            attributes: {
                recordId: '00O5j000009A3SjEAK',
                objectApiName: 'Report',
                actionName: 'view'
            },
            state: {
                fv0: 'No'
            }
        });

Ezoic
    }

Ezoic
}
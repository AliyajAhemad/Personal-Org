import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class HelpTextasHyperlink extends NavigationMixin( LightningElement ) {
     
    handleOnClick() {

        console.log(
            'Inside On Click Method'
        );

        this[ NavigationMixin.Navigate ] ( {
            type: 'standard__objectPage',
            attributes: {
                objectApiName: 'Account',
                actionName: 'home',
            }
        } );
        
    }

}
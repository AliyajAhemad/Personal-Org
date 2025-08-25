import {LightningElement} from 'lwc';
import LASTNAME from '@salesforce/schema/Contact.LastName';
import FIRSTNAME from '@salesforce/schema/Contact.FirstName';
import EMAIL from '@salesforce/schema/Contact.Email';
import CONTACT_OBJECT from '@salesforce/schema/Contact';
import {ShowToastEvent} from 'lightning/platformShowToastEvent'

export default class SampleParentComponent extends LightningElement{
    fields = [LASTNAME, FIRSTNAME, EMAIL];
    objectApiName = CONTACT_OBJECT;

    handleSuccess(event){
        const showToast = new ShowToastEvent({
            title:"Contact Created",
            message:"Record Id: "+event.detail.id,
            variant:"Success"
        });

        this.dispatchEvent(showToast);
    }
}
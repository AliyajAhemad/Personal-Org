import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { CloseActionScreenEvent } from 'lightning/actions';

export default class LWCinQuickAction extends LightningElement {
    saveAction() {
        // Show a success toast
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Success',
                message: 'saved successfully!',
                variant: 'success',
            }),
        );

        // Close the quick action panel
        this.dispatchEvent(new CloseActionScreenEvent());
    }

    closeAction() {
        console.log('closeAction');
        this.dispatchEvent(new CloseActionScreenEvent());
    }
}
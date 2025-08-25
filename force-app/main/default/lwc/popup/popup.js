import { LightningElement, track } from 'lwc';

export default class Popup extends LightningElement {

    @track checkBool = false;

    showPopUp(){

        this.checkBool = true;
       
    }

    closeModal() { 
 
        this.checkBool = false; 
 
    }

}
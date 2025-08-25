import { LightningElement, api } from 'lwc';
export default class SampleChildComponent extends LightningElement {
    message = 'Hello world';
    @api
    showAlert(){
        alert(this.message);
    }
}
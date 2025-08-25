import { LightningElement,api ,track} from 'lwc';
export default class ChildLwcComponent extends LightningElement {
    //api
    @api
    message;

    @api
    fun(){
        alert("function called");
        console.log("function called");
    }

    @api
    parentMessage;

    //track - refresh html to show latest data - only for variables
    @track
    listContact;
    
    //wire

}
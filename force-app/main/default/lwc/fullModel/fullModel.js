import { LightningElement,track,api } from 'lwc';
import MyModal from 'c/myModel';



export default class FullModel extends LightningElement {

    @track modalStyle;
    @track showModel = false;

    connectedCallback() {
        // Calculate the viewport height
        const viewportHeight = window.innerHeight;
        // Set the modal height to match the viewport height
        this.modalStyle = `height: ${viewportHeight}px`;
    }


     async handleClick() {
         this.showModel = true;
        // const result = await MyModal.open({
        //     size: 'full', // You can customize the size here
        //     content: 'This is a sample message inside the modal.',
        // });
        console.log(result); // Logs the result when the modal is closed
    }
}
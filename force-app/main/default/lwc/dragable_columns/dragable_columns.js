import { LightningElement ,track} from 'lwc';
import { log } from 'lightning/logger';

export default class Dragable_columns extends LightningElement {
    @track showModal = false;
    @track columns = [
        { label: 'Name', field: 'name' },
        { label: 'Email', field: 'email' },
        { label: 'Phone', field: 'phone' },
        { label: 'LastName', field: 'lastname' },
    ];

    @track data = [
        { id: '1', name: 'John Doe', email: 'john@example.com',phone : '902324', lastname : 'ahemad' },
        { id: '2', name: 'Jane Smith', email: 'jane@example.com',phone : '902324', lastname : 'ahemad' },
    ];

   connectedCallback() {
       log('hello rajneesh'+this.columns);
   }
     
    openModal() {
        this.showModal = true;
    }

    closeModal() {
        this.showModal = false;
    }

    handleDragStart(event) {
        event.dataTransfer.setData('text/plain', event.target.dataset.index);
    }

    handleDrop(event) {
        event.preventDefault();
        const fromIndex = parseInt(event.dataTransfer.getData('text/plain'));
        const toIndex = parseInt(event.target.dataset.index);
        
        if (fromIndex !== toIndex) {
            const draggedColumn = this.columns[fromIndex];
            this.columns.splice(fromIndex, 1);
            this.columns.splice(toIndex, 0, draggedColumn);
        }
    }
}
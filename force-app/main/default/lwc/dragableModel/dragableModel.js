import { LightningElement,track } from 'lwc';
export default class DragableModel extends LightningElement {
     @track isModalOpen = false;
    startX = 0;
    startY = 0;
    modalStyle = '';
    isDragging = false;

    handleMouseDown(event) {
        this.handleDragStart(event.clientX, event.clientY);
    }

    handleTouchStart(event) {
        const touch = event.touches[0];
        this.handleDragStart(touch.clientX, touch.clientY);
    }

    handleDragStart(clientX, clientY) {
        if (this.isHeaderClicked(clientX, clientY)) {
            event.stopPropagation();
            this.isDragging = true;
            this.startX = clientX;
            this.startY = clientY;
            window.addEventListener('mousemove', this.handleMouseMove.bind(this));
            window.addEventListener('touchmove', this.handleTouchMove.bind(this));
            window.addEventListener('mouseup', this.handleMouseUp.bind(this));
            window.addEventListener('touchend', this.handleTouchEnd.bind(this));
        }
    }

    isHeaderClicked(clientX, clientY) {
        return this.template.querySelector('.slds-modal__header_draggable').contains(event.target);
    }

    handleMouseMove(event) {
        if (this.isDragging) {
            this.handleDragMove(event.clientX, event.clientY);
        }
    }

    handleTouchMove(event) {
        const touch = event.touches[0];
        this.handleDragMove(touch.clientX, touch.clientY);
    }

    handleDragMove(clientX, clientY) {
        const deltaX = clientX - this.startX;
        const deltaY = clientY - this.startY;
        this.modalStyle = `transform: translate(${deltaX}px, ${deltaY}px);`;
    }

    handleMouseUp() {
        this.isDragging = false;
        this.removeDragListeners();
    }

    handleTouchEnd() {
        this.isDragging = false;
        this.removeDragListeners();
    }

    removeDragListeners() {
        window.removeEventListener('mousemove', this.handleMouseMove.bind(this));
        window.removeEventListener('touchmove', this.handleTouchMove.bind(this));
        window.removeEventListener('mouseup', this.handleMouseUp.bind(this));
        window.removeEventListener('touchend', this.handleTouchEnd.bind(this));
    }

    openModel() {
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
        this.modalStyle = '';
    }

    submitDetails() {
        // Add your submit logic here
    }
}
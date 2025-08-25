import { LightningElement, track } from 'lwc';

export default class OffCanvasLwc extends LightningElement {
    @track isOpen = false;

    get overlayClass() {
        return this.isOpen ? 'overlay show' : 'overlay';
    }

    get panelClass() {
        return this.isOpen ? 'panel show' : 'panel';
    }

    togglePanel() {
        this.isOpen = !this.isOpen;
    }

    closePanel() {
        this.isOpen = false;
    }
}
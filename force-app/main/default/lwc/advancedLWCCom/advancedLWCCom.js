import { LightningElement, track } from 'lwc';

export default class AdvancedLWCCom extends LightningElement {
    @track isExpanded = true;

    get buttonLabel() {
        return this.isExpanded ? 'Collapse Tabs' : 'Expand Tabs';
    }

    get tabContainerClass() {
        return this.isExpanded ? 'slds-show' : 'slds-hide';
    }

    toggleTabs() {
        this.isExpanded = !this.isExpanded;
    }
}
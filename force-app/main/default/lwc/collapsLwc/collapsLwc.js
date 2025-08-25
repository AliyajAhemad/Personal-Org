import { LightningElement,track } from 'lwc';
export default class CollapsLwc extends LightningElement {
 @track isCollapsed = true;

    get collapseClass() {
        return this.isCollapsed ? 'collapse' : 'collapse show';
    }

    toggleCollapse() {
        this.isCollapsed = !this.isCollapsed;
    }
}
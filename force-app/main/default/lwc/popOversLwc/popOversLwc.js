import { LightningElement,track } from 'lwc';
export default class PopOversLwc extends LightningElement {
  @track isVisible = false;
    popoverStyle = '';
    arrowStyle = '';

    renderedCallback() {
        if (this.isVisible) {
            this.calculatePosition();
        }
    }

    calculatePosition() {
        const popover = this.template.querySelector('.popover');
        const trigger = this.template.host; // Assuming the host element is the trigger

        if (!popover || !trigger) return;

        const triggerRect = trigger.getBoundingClientRect();
        const popoverRect = popover.getBoundingClientRect();

        let top = triggerRect.bottom + window.scrollY;
        let left = triggerRect.left + window.scrollX;
        let arrowTop = '-10px';
        let arrowLeft = `${triggerRect.width / 2 - 10}px`;

        if (top + popoverRect.height > window.innerHeight) {
            top = triggerRect.top - popoverRect.height + window.scrollY;
            arrowTop = `${popoverRect.height}px`;
        }

        if (left + popoverRect.width > window.innerWidth) {
            left = window.innerWidth - popoverRect.width + window.scrollX;
            arrowLeft = `${triggerRect.left - left + triggerRect.width / 2 - 10}px`;
        }

        this.popoverStyle = `top: ${top}px; left: ${left}px;`;
        this.arrowStyle = `top: ${arrowTop}; left: ${arrowLeft};`;
    }
}
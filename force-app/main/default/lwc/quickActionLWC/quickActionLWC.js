import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { CloseActionScreenEvent } from 'lightning/actions';

export default class QuickActionLWC extends LightningElement {
    // Component properties
    inputValue = '';
    priorityValue = '';
    containerWidth = '800px'; // Default width, can be made @api configurable
    
    // Priority options for combobox
    priorityOptions = [
        { label: 'High', value: 'high' },
        { label: 'Medium', value: 'medium' },
        { label: 'Low', value: 'low' }
    ];

    // Dynamic style for container
    get containerStyle() {
        return `min-width: ${this.containerWidth}`;
    }

    // Input change handlers
    handleInputChange(event) {
        this.inputValue = event.target.value;
    }

    handlePriorityChange(event) {
        this.priorityValue = event.detail.value;
    }

    // Action handlers
    handleCancel() {
        this.dispatchEvent(new CloseActionScreenEvent());
    }

    handleSubmit() {
        if (!this.validateForm()) {
            return;
        }

        // Process form submission
        this.processSubmission()
            .then(() => {
                this.showToast('Success', 'Action completed successfully', 'success');
                this.dispatchEvent(new CloseActionScreenEvent());
            })
            .catch(error => {
                this.showToast('Error', error.body.message, 'error');
            });
    }

    // Form validation
    validateForm() {
        if (!this.inputValue.trim()) {
            this.showToast('Error', 'Please enter some text', 'error');
            return false;
        }
        
        if (!this.priorityValue) {
            this.showToast('Error', 'Please select a priority', 'error');
            return false;
        }
        
        return true;
    }

    // Submission processing (simulated)
    processSubmission() {
        return new Promise((resolve) => {
            // Simulate async operation
            setTimeout(() => {
                console.log('Submitting:', {
                    text: this.inputValue,
                    priority: this.priorityValue
                });
                resolve();
            }, 500);
        });
    }

    // Toast utility
    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({
            title,
            message,
            variant
        }));
    }
}
import { LightningElement, track, wire } from 'lwc';
import getRecords from '@salesforce/apex/LeaveRequestHandler.getRecords';
import approveRecord from '@salesforce/apex/LeaveRequestHandler.approveRecord';
import rejectRecord from '@salesforce/apex/LeaveRequestHandler.rejectRecord';

export default class LeaveRequestComponent extends LightningElement {
    @track records = [];
    @track selectedRecordIds = [];
    @track rowNumbers = 1;
    @track showReason = false;

    get checkCheckbox() {
        return this.selectedRecordIds.length !== 0;
    }

    // Define a getter for showCheckbox
    get showCheckbox() {
        return this.selectedRecordIds.length === 0;
    }


    connectedCallback() {
        // Manually call the Apex method to fetch records
        getRecords()
            .then(result => {
                if (result) {
                    this.records = result.map((rec) => ({
                        ...rec,
                        rowNumber: this.rowNumbers++,
                        showApproveButton: rec.Status__c === 'Pending' ? false : true,
                        showRejectButton: rec.Status__c === 'Pending' ? false : true,
                        formattedFromDate: new Intl.DateTimeFormat('en-US', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: true,
                        }).format(new Date(rec.From__c)),
                        formattedToDate: new Intl.DateTimeFormat('en-US', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: true,
                        }).format(new Date(rec.To__c))
                    }));

                }
            })
            .catch(error => {

                console.error('Error fetching records: ' + JSON.stringify(error));
            });

    }

    handleRecordClick(event) {
        const selectedRecordId = event.currentTarget.dataset.recordId;
        this.records = this.records.map((rec) => ({
            ...rec,
            showActions: rec.Id === selectedRecordId,

        }));
    }

    handleApprove(event) {
        const selectedRecordId = event.target.dataset.recordId;
        approveRecord({ recordId: selectedRecordId })
            .then(() => {
                // Update the status locally after approval.
                this.records = this.records.map((rec) => {
                    if (rec.Id === selectedRecordId) {
                        rec.Status__c = 'Approved';
                        rec.showApproveButton = true;
                        rec.showRejectButton = true;
                    }
                    return rec;
                });
                this.selectedRecordIds = this.selectedRecordIds.filter(id => id !== selectedRecordId);
            })
    }

    handleReject(event) {
        const selectedRecordId = event.target.dataset.recordId;
        rejectRecord({ recordId: selectedRecordId })
            .then(() => {
                // Update the status locally after rejection.
                this.records = this.records.map((rec) => {
                    if (rec.Id === selectedRecordId) {
                        rec.Status__c = 'Declined';
                        rec.showApproveButton = true;
                        rec.showRejectButton = true;
                    }
                    return rec;
                });
                this.selectedRecordIds = this.selectedRecordIds.filter(id => id !== selectedRecordId);
            })
    }

    handleCheckboxChange(event) {
        const recordId = event.target.dataset.recordId;
        if (event.target.checked) {
            // Add to selectedRecordIds if checked
            this.selectedRecordIds = [...this.selectedRecordIds, recordId];
        } else {
            // Remove from selectedRecordIds if unchecked
            this.selectedRecordIds = this.selectedRecordIds.filter(id => id !== recordId);
        }
        console.log(JSON.stringify(this.selectedRecordIds));
    }

    selectAll(event) {
        const checkboxes = this.template.querySelectorAll('[data-type="checkbox"]');
        //console.log(checkboxes);
        this.selectedRecordIds = [];

        for (const checkbox of checkboxes) {
            const status = checkbox.dataset.status__c;
            if (event.target.checked) {
                if (status === 'Pending') {
                    this.selectedRecordIds.push(checkbox.dataset.recordId);
                    checkbox.checked = true; // Mark it as checked
                }
            } else {
                if (status === 'Pending') {
                    checkbox.checked = false; // Uncheck it
                }
            }
        }
        console.log(JSON.stringify(this.selectedRecordIds));
    }


    handleApproveSelected() {
        // Get the selected record IDs and perform the approve action for each ID
        this.selectedRecordIds.forEach((recId) => {
            //console.log(recordId);
            // Call your approveRecord method for each record (you need to implement it)
            approveRecord({ recordId: recId })
                .then(() => {
                    // Update the status locally after approval.
                    this.records = this.records.map((rec) => {
                        if (rec.Id === recId) {
                            rec.Status__c = 'Approved';
                            rec.showApproveButton = true;
                            rec.showRejectButton = true;
                        }
                        return rec;
                    });
                    this.selectedRecordIds.length = 0;
                })
                .catch(error => {


                });
        });
    }

    handleDeclineSelected() {
        // Get the selected record IDs and perform the decline action for each ID
        this.selectedRecordIds.forEach((recId) => {
            // Call your declineRecord method for each record (you need to implement it)
            rejectRecord({ recordId: recId })
                .then(() => {
                    // Update the status locally after decline.
                    this.records = this.records.map((rec) => {
                        if (rec.Id === recId) {
                            rec.Status__c = 'Declined';
                            rec.showApproveButton = true;
                            rec.showRejectButton = true;
                        }
                        return rec;
                    });
                    this.selectedRecordIds.length = 0;
                })
                .catch(error => {

                });
        });
    }


    reasonOver(){
        this.showReason = true;
    }

    reasonOut(){
        this.showReason = false;
    }
}
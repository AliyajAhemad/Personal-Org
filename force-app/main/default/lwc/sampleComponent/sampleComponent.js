import { LightningElement,track } from 'lwc';
import getRecords from '@salesforce/apex/sampleComponentController.getRecords';
import getUsers from '@salesforce/apex/sampleComponentController.getUsers';
//import updateOwner from '@salesforce/apex/sampleComponentController.updateOwner';

export default class SampleComponent extends LightningElement {
@track recordsGrouped=[];
@track showModal = false;
selectedOwner = '';
selectedAccount = '';

@track users = [];

connectedCallback() {
        getRecords()
        .then((result) => {
                if (result) {
                    console.table(result);
                    // Group records by ownerName
                    this.groupRecordsByOwner(result);
                    //console.log(result);
                }
        })
        .catch((error) => {
                console.error(error);
        });

        getUsers()
        .then((result) => {
                if (result) {
                    
                   this.users = result.map((rec) => ({
                        ...rec,
                        label: rec.Name,
                        value: rec.Name,
                    }));
                   //console.log('users : '+JSON.stringify(this.users));
                }
        })
        .catch((error) => {
                console.error(error);
        });
    }

    groupRecordsByOwner(result) {
        // Initialize an empty array to hold the groups
        const groupedRecords = [];

        result.forEach((record) => {
            const ownerName = record.ownerName;
            // Check if there's already a group for this ownerName
            const existingGroup = groupedRecords.find(group => group.ownerName === ownerName);

            if (existingGroup) {
                // Add the record to the existing group
                existingGroup.records.push(record);
            } else {
                // Create a new group with the ownerName and add the record
                groupedRecords.push({
                    ownerName: ownerName,
                    records: [record],
                });
            }
        });

        // Now, groupedRecords contains the grouped data
        this.recordsGrouped = groupedRecords;
    }

    handleButtonClick() {
        // Show the modal dialog
        this.showModal = true;
    }

    closePopup() {
        // Close the modal dialog
        this.showModal = false;
    }
    

    // Handle the owner change
    handleOwnerChange(event) {
        this.selectedOwner = event.target.value;
        this.selectedAccount = event.currentTarget.dataset.recordId;
       // console.log(this.selectedOwner);
       console.log(this.selectedAccount);
    }

    // Handle the button click to change owner
    handleChangeOwner() {
            const matchingOption = this.users.find(option => option.label == this.selectedOwner);
            console.log(JSON.stringify(matchingOption));
    }


}
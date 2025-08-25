import { LightningElement, wire } from 'lwc';
import fetchAccounts from '@salesforce/apex/DatatableWithTopLevelActionController.fetchAccounts';
import { NavigationMixin } from 'lightning/navigation';

export default class DatatableWithTopLevelAction extends NavigationMixin( LightningElement ) {
     
    accounts;
    error;
    selectedAccounts = [];
    columns = [   
        { label: 'Name', fieldName: 'Name' },
        { label: 'Industry', fieldName: 'Industry' },
        {
            type: 'action',
            typeAttributes: { rowActions: this.getRowActions.bind( this ) }
        }
    ];

    @wire( fetchAccounts )  
    wiredAccount( { error, data } ) {

        if ( data ) {

            this.accounts = data;
            this.error = undefined;

        } else if ( error ) {

            this.error = error;
            this.accounts = undefined;

        }

    }

    getRowActions( row, doneCallback ) {

        const actions = [];

        if ( this.selectedAccounts && this.selectedAccounts.includes( row[ 'Id' ] ) ) {
            actions.push( {
                'label': 'View',
                'name': 'view'
            } );
            actions.push( {
                'label': 'Edit',
                'name': 'edit'
            } );
        }

        setTimeout( () => {
            doneCallback( actions );
        }, 200 );

    }

    handleRowAction( event ) {

        const actionName = event.detail.action.name;
        const row = event.detail.row;
        switch ( actionName ) {
            case 'view':
                this[ NavigationMixin.Navigate ] ( {
                    type: 'standard__recordPage',
                    attributes: {
                        recordId: row.Id,
                        actionName: 'view'
                    }
                } );
                break;
            case 'edit':
                this[ NavigationMixin.Navigate ] ( {
                    type: 'standard__recordPage',
                    attributes: {
                        recordId: row.Id,
                        objectApiName: 'Account',
                        actionName: 'edit'
                    }
                });
                break;
            default:
        }

    }

    handleRowSelection( event ) {

        const selectedRows = event.detail.selectedRows;

        for ( let i = 0; i < selectedRows.length; i++ ) {

            this.selectedAccounts.push( selectedRows[ i ].Id );

        }

    }

    handleOnselect( event ) {
        
        let selectedAction = event.detail.value;

        if ( selectedAction == 'New' ) {

            console.log( 'Inside Account Creation' );
            this[ NavigationMixin.Navigate ] ( {
                type: 'standard__objectPage',
                attributes: {
                    objectApiName: 'Account',
                    actionName: 'new'
                }
            } );

        }

    }

}
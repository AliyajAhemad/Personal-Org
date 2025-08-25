import { LightningElement } from 'lwc';
import getAccounts from '@salesforce/apex/ParentController.getAccounts';
import getAccountsWithLimit from '@salesforce/apex/ParentController.getAccountsWithLimit';

export default class ParentLwcComponent extends LightningElement {
funcClickHere(){
    this.template.querySelector('c-child-lwc-component').func();
}
showAccount(){
    getAccounts()
    .then(result=>{
        console.log('result',result);
        console.log('result'+JSON.stringify(result))
    })
    .catch(error=>{
        console.log('error',error);
    })
}

}
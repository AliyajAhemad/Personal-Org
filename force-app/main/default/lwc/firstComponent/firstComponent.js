import { LightningElement } from 'lwc';
import getRecords from '@salesforce/apex/getTable.getRecords';
import updateRecords from '@salesforce/apex/getTable.updateRecord';
export default class FirstComponent extends LightningElement {
    records=[];
    getResult(){
        getRecords()
        .then(result=>{
            if(result){
                this.records = result;
                // console.log(JSON.stringify(this.records));
            }
        })
    }
connectedCallback() {
    this.getResult();
}

handleChange(event){
    console.log('RecordID : '+event.target.record+' value : '+event.target.value+' field : '+ event.target.field);
const list = this.records.map((elm)=>{
    if(elm.Id===event.target.record){
        if(event.target.field==='Mon__c'){
            return{...elm,Mon__c:event.target.value}
        }else if(event.target.field==='Tue__c'){
            return{...elm,Tue__c:event.target.value}
        }else if(event.target.field==='Wed__c'){
            return{...elm,Wed__c:event.target.value}
        }else if(event.target.field==='Thus__c'){
            return{...elm,Thus__c:event.target.value}
        }else if(event.target.field==='Fri__c'){
            return{...elm,Fri__c:event.target.value}
        }else if(event.target.field==='Sat__c'){
            return{...elm,Sat__c:event.target.value}
        }
    }
    return elm;
});
// console.log('list : '+JSON.stringify(list));
this.records = list;
// console.log(''+JSON.stringify(this.records));

}

handleSave(){
    updateRecords({records:this.records})
    .then(result=>{
        alert('result : '+result);
    })
    
}
}
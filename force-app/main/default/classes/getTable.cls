public class getTable {
@AuraEnabled
public static List<Table__c> getRecords(){
    
    List<Table__c> table = [Select Id,Mon__c,Tue__c,Wed__c,Thus__c,Fri__c,Sat__c from Table__c];
    return table;
}

@AuraEnabled
public static string updateRecord(List<Table__c> records){
    try{
    update records;
    return 'success';
    }catch(DmlException e){
        return 'failed';
    }
}
}
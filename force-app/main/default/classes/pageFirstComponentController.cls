public class pageFirstComponentController {
    @AuraEnabled
    public static Account getAccount(){
        Account acc = [select id,name,Phone,Email__c,Industry,Rating,YearStarted from account where name = 'Aura Component'];
        return acc;
    }       
    
    @AuraEnabled
    public static List<Contact> getContacts(){
        List<Contact> conList = [select id,name,phone,email from contact limit 10];
        return conList;
    }
}
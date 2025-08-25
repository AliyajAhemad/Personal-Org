@RestResource(urlMapping='/Banks/*')
global with sharing class manageBank {
    @httpGet
    global static List<Bank__c> getBanks(){
        List<Bank__c> banks =new List<Bank__c>([select id,name from bank__c]);
        return banks;
    }
}
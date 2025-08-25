/**
 * @description       : 
 * @author            : ChangeMeIn@UserSettingsUnder.SFDoc
 * @group             : 
 * @last modified on  : 10-24-2023
 * @last modified by  : ChangeMeIn@UserSettingsUnder.SFDoc
**/
public with sharing class LeaveRequestHandler {
    @AuraEnabled
    public static List<Leave_Request__c> getRecords(){  
        List<Leave_Request__c> records = [select id,Type__c,From__c, To__c, Reason__c,days__c, Status__c,Empolyee_Name__c,CreatedDate from Leave_Request__c  order by Status__c];
        return records;
    }

    @AuraEnabled
    public static void approveRecord(String recordId) {
        Leave_Request__c recordToUpdate = new Leave_Request__c(Id = recordId, Status__c = 'Approved');
        update recordToUpdate;
        
    }

    @AuraEnabled
    public static void rejectRecord(String recordId) {
        Leave_Request__c recordToUpdate = new Leave_Request__c(Id = recordId, Status__c = 'Declined');
        update recordToUpdate;
    }

}
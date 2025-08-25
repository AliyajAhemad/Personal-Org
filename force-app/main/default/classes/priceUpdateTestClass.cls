@isTest
private class priceUpdateTestClass {
    static testMethod void insertPrice(){
        Course__c c = new Course__c(price__c = 100);
        Test.startTest();
        	insert c;
        Test.stopTest();
        
    }
}
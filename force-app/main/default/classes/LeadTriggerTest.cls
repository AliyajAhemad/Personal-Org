@istest
private class LeadTriggerTest {
    @testSetup
    static void setupTestData(){
    	Lead l1 = new Lead();
        l1.LastName = 'deval1';
        l1.Company = 'appstrail';
        l1.email = 'deval@gmail.com';
        insert l1;
        
        Lead l2 = new Lead();
        l2.LastName = 'deval2';
        l2.Company = 'appstrail';
        l2.email = 'devalp@gmail.com';
        insert l2;
    }
    /*
    @istest
    static void newduplicateLeads(){
        Lead l2 = new Lead();
        l2.LastName = 'deval';
        l2.Company = 'appstrail';
        l2.email = 'deval@gmail.com';
        test.startTest();
        insert l2;
        test.stopTest();
    }*/
    @istest
    static void updatedDuplicatLeads(){
        Lead l = [select id,email from lead where name ='deval2'];
        l.email = 'deval@gmail.com';
        test.startTest();
        update l;
        test.stopTest();
    }
}
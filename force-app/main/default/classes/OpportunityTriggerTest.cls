@isTest
private class OpportunityTriggerTest {
    @testSetup
    static void setupTestData() {
		Opportunity newOpp1 = new Opportunity();
        Date today = Date.today();
        Date CloseDate = today.addMonths(1);
        newOpp1.Name = 'Test Opportunity one';
        newOpp1.CloseDate = CloseDate;
        newOpp1.StageName='Prospecting';
        insert newOpp1;
        
        Opportunity newOpp2 = new Opportunity();
        Date t = Date.today();
        Date CD = t.addMonths(1);
        newOpp2.Name = 'Test Opportunity two';
        newOpp2.CloseDate = CD;
        newOpp2.StageName='Closed Won';
        insert newOpp2;
    }

    @IsTest
    static void updateOpportunity() {
       	Opportunity insertedOpp = [SELECT Id, StageName FROM Opportunity WHERE Name =:'Test Opportunity one'];
        insertedOpp.StageName = 'Closed Won';
        Test.startTest();
        update insertedOpp;
        Test.stopTest();
    }
    
    @IsTest
    static void deleteOpportunity(){
        Opportunity opp = [SELECT Id FROM Opportunity WHERE Name =:'Test Opportunity two'];
        Test.startTest();
        delete opp;
        Test.stopTest();
    }
}
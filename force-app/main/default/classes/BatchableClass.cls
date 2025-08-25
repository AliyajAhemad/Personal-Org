public class BatchableClass implements Database.Batchable<sObject>, Database.AllowsCallouts {
    private List<Id> recordIds; // Change recordList to hold IDs instead of SObjects
    
    public BatchableClass(List<Id> recordIds) {
        this.recordIds = recordIds;
    }
    
    public Database.QueryLocator start(Database.BatchableContext bc) {
        return Database.getQueryLocator([SELECT Id, Name FROM Account WHERE Id IN :recordIds]);
    }

    public void execute(Database.BatchableContext bc, List<sObject> scope) {
        // Process each record in the scope
        for (SObject s : scope) {
            System.debug('SObject Id: ' + s.Id + ', Name: ' + s.get('Name')); // Accessing 'Name' dynamically
            // Implement your business logic here
        }
    }

    public void finish(Database.BatchableContext bc) {
        // Implement any post-processing logic here
    }
}
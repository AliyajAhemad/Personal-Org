public class QueuableClass implements Queueable, Database.AllowsCallouts {
    
    /*private List<Id> recordIds;
    
    // Constructor to initialize the record list
    public QueuableClass(List<Id> recordIds) {
        this.recordIds = recordIds;
    }
    */
    public void execute(QueueableContext context) {
        List<Id> recordIds = new List<Id>();
        for(Account acc : [select id from Account]){
            recordIds.add(acc.Id);
        }
        BatchableClass batch = new BatchableClass(recordIds);
        Database.executeBatch(batch, 2000); // Increase the batch size to process more records
    }

}
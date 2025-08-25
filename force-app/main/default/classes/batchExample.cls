public class batchExample implements Database.Batchable<sObject> {

    public Database.QueryLocator start(Database.BatchableContext BC) {
        // collect the batches of records or objects to be passed to execute
       	String query = 'SELECT Id, Name FROM Account WHERE Name = \'batchAccountWebkul\'';
		return Database.getQueryLocator(query);

    }
    
    public void execute(Database.BatchableContext context, List<Account> accList) {

    	System.debug('job id : '+context.getJobId());
        System.debug('job id : '+context.getChildJobId());

        // process each batch of records

       for(Account acc : accList)
        {        
               // Update the Account Name 
            acc.Name = 'batchAccountWebkul';
        }
        try {
            // Update the Account Record
            update accList;
        
        } catch(Exception e) {
            System.debug(e);
        }
        
    }   
    
    public void finish(Database.BatchableContext BC) {
        // execute any post-processing operations
  }
}
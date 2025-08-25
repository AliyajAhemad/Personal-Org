public class AccountNameUpdateBatch implements Database.Batchable<sObject>{
    public static Database.QueryLocator start(Database.BatchableContext BC){
        String query = 'SELECT Id, Name FROM Account';
        return Database.getQueryLocator(query);
    }
    
    public static void execute(Database.BatchableContext BC, List<sObject> scope){
        
        AccountTriggerhandler.isBatch = true;
        
        List<Account> accountsToUpdate = new List<Account>();
        for(sObject obj: scope){
            Account acc = (Account) obj;
            acc.Name = 'Test';
            accountsToUpdate.add(acc);
        }
        
        update accountsToUpdate;
    }
    
    public static void finish(Database.BatchableContext BC){}
}
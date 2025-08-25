public class BatchClassExample implements Database.Batchable<SObject> {

    public Database.QueryLocator start(Database.BatchableContext BC) {
        return Database.getQueryLocator('SELECT Id FROM Account LIMIT 10');
    }

    public void execute(Database.BatchableContext BC, List<Account> scope) {
        List<User> users = [
            SELECT Id, Username 
            FROM User 
            WHERE Username IN ('nathanfernandes@user.com')
        ];

        if(!users.isEmpty()){
            for(Account acc: scope){
                acc.ownerId = users[0].Id;
            }
        }

        try{
            update scope;
        }catch(Exception e){
            System.debug('Exception Message: '+e.getMessage());
            System.debug('Exception Line Number: '+e.getLineNumber());
        }
    }

    public void finish(Database.BatchableContext BC) {
    }
}
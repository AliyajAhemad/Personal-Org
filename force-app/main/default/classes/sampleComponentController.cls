public class sampleComponentController {
    public class AccountInfo {
        public Id accountId { get; set; }
        public String accountName { get; set; }
        public String ownerName { get; set; }
        public Integer opportunityCount { get; set; }
        public Integer activityCount { get; set; }

        public AccountInfo(Id accountId, String accountName, String ownerName, Integer opportunityCount, Integer activityCount) {
            this.accountId = accountId;
            this.accountName = accountName;
            this.ownerName = ownerName;
            this.opportunityCount = opportunityCount;
            this.activityCount = activityCount;
        }
    }


    @AuraEnabled
    public static List<AccountInfo> getRecords(){

        List<Account> accList = [SELECT Id, Name, Owner.Name FROM Account limit 5];

        Set<Id> accountIds = new Set<Id>();
        Map<Id, String> accOwnerName = new Map<Id, String>();

        for (Account acc : accList) {
            accountIds.add(acc.Id);
            accOwnerName.put(acc.Id, acc.Owner.Name);
        }
        //System.debug('accountIds : '+accountIds);
        //System.debug('owner names : '+accOwnerName);

        List<Account> accountsWithOpportunities = [SELECT Id, Name, (SELECT Id, Name FROM Opportunities) FROM Account WHERE Id IN :accountIds];
        map<Id,Integer>oppCount = new map<Id,Integer>();
        for (Account acc : accountsWithOpportunities) {
            oppCount.put(acc.id,acc.Opportunities.size());
        }
        //System.debug('oppCount : '+oppCount);

        List<Account> accountsWithActivities = [SELECT Id, Name, (SELECT Id FROM Tasks), (SELECT Id FROM Events) FROM Account WHERE Id IN :accountIds];
        map<Id,Integer>activityCount = new map<Id,Integer>();
        for (Account acc : accountsWithActivities) {
            Integer totalActivities = acc.Tasks.size() + acc.Events.size();
            activityCount.put(acc.id,totalActivities);
        }
        //System.debug('activityCount : '+activityCount);


        //combine all account info
        List<AccountInfo> result = new List<AccountInfo>();
        for (Account acc : accList) {
            AccountInfo info = new AccountInfo(
                acc.Id,
                acc.Name,
                accOwnerName.get(acc.Id),
                oppCount.get(acc.Id),
                activityCount.get(acc.Id)
            );
            result.add(info);
            //System.debug('info : '+info);
        }
        System.debug('result : '+result);
        return result;
    }

    @AuraEnabled
    public static List<User> getUsers(){
        List<User> userList = [select id,name from user ];
        return userList;
    }
   
}
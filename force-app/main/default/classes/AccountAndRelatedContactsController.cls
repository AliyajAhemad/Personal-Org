public class AccountAndRelatedContactsController {
	@AuraEnabled
    public static List<Account> getAccounts(){
        List<Account> accList = new List<Account>();
        accList = [select id,name from account limit 10];
        /*
        for(Account acc:accList){
			System.debug(acc);
        }*/
        return accList;
    }
}
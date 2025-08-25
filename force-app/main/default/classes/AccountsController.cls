public class AccountsController {
@AuraEnabled
    public static List<Account> getAccounts()
    {
        List<Account> accList = [Select Name,Phone,Industry from Account limit 50];
        if(accList.size()>0)
        {
            return accList;
        }
        return null;
    }
}
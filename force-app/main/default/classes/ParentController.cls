public class ParentController{
    @AuraEnabled(cacheable=true)
    public static List<Account> getAccounts(){
        return [Select id from Account];
    }
}
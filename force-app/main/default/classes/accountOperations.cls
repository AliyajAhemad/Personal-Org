public class accountOperations {
@AuraEnabled
public static List<Account> getAccounts(){
     return [select Id,name from account];
}
}
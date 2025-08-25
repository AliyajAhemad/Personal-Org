public class FilterDatatableController {
 @AuraEnabled( cacheable = true )
    public static List< Account > fetchAccounts() {
     
        return [
            SELECT Id, Name, Industry, Active__c
            FROM Account
            LIMIT 10
        ];
         
    }
}
public class ColumnWithDecimalValuesDTController {
 @AuraEnabled( cacheable = true )
    public static List < Opportunity > fetchOpptys(){
        
        return [
            SELECT Id, Name, AccountId, Account.Name, Decimal__c,Amount
            FROM Opportunity LIMIT 10
        ];
        
    }
}
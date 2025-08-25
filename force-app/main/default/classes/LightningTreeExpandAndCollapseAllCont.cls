public class LightningTreeExpandAndCollapseAllCont {
     @AuraEnabled(cacheable=true)
    public static List < Account > fetchAccounts() {
        return [
            SELECT Id, Name, Industry,
            ( SELECT Id, Name FROM Contacts )
            FROM Account LIMIT 5
        ];
        
    }
     
}
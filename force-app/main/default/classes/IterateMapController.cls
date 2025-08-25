public class IterateMapController {
      @AuraEnabled( cacheable = true )
    public static Map < Id, Account > fetchMapData(){
        
        return new Map < Id, Account > (

            [ 
                SELECT Id, Name, Industry
                FROM Account
                LIMIT 5
            ]

        );
        
    }
}
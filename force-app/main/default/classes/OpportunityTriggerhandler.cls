public class OpportunityTriggerhandler { 
    
    public static void handleInsert(List<Opportunity> oppList) {
        List<AccountTeamMember> newAccTeamMemsList = new List<AccountTeamMember>();
        Set<Id> accountIds = new Set<Id>();
        Set<Id> ownerIds = new Set<Id>();

        for (Opportunity opp : oppList) {
            if (opp.AccountId != null) {
                accountIds.add(opp.AccountId);
                ownerIds.add(opp.OwnerId);
            }
        }

        Map<String, AccountTeamMember> existingTeamMembers = new Map<String, AccountTeamMember>();

        for (AccountTeamMember teamMember : [SELECT Id, AccountId, UserId FROM AccountTeamMember WHERE AccountId IN :accountIds AND UserId IN :ownerIds]) {
            existingTeamMembers.put(teamMember.AccountId + '_' + teamMember.UserId, teamMember);
        }

        for (Opportunity opp : oppList) {
            if (opp.AccountId != null) {
                String key = opp.AccountId + '_' + opp.OwnerId;
                if (!existingTeamMembers.containsKey(key)) {
                    AccountTeamMember accTeamMem = new AccountTeamMember();
                    accTeamMem.AccountId = opp.AccountId;
                    accTeamMem.UserId = opp.OwnerId;
                    newAccTeamMemsList.add(accTeamMem);
                }
            }
        }

        // DML OPERATIONS
        try {
            if (newAccTeamMemsList.size() > 0) {
                insert newAccTeamMemsList;
            }
        } catch (DmlException e) {
            System.debug('DML Exception: ' + e.getMessage());
        }
    }

    public static void handleDelete(List<Opportunity> oppOldList) {
        Set<Id> accountIds = new Set<Id>();
        Set<Id> ownerIds = new Set<Id>();
        Map<String, AccountTeamMember> teamMembers = new Map<String, AccountTeamMember>();
        Map<String, Opportunity> remainingOpportunitiesMap = new Map<String, Opportunity>();
		
        for (Opportunity opp : oppOldList) {
            accountIds.add(opp.AccountId);
            ownerIds.add(opp.OwnerId);
        }
        
        for(Opportunity opp : [SELECT Id, AccountId, OwnerId FROM Opportunity WHERE AccountId IN :accountIds AND OwnerId IN :ownerIds]){
            remainingOpportunitiesMap.put(opp.AccountId + '_' + opp.OwnerId, opp);
        }
        //System.debug('remaining opp : '+remainingOpportunitiesMap);
        
       	Set<Id> accIds = new Set<Id>();
        Set<Id> oIds = new Set<Id>();
        for(Opportunity opp : oppOldList){
            String key = opp.AccountId + '_' + opp.OwnerId;
            if (remainingOpportunitiesMap.containsKey(key)) {
                accIds.add(opp.AccountId);
                oIds.add(opp.OwnerId);
            }      
        }
        //System.debug('account Id :'+accIds);
        //System.debug('owner Id'+oIds);
        
        for (AccountTeamMember teamMember : [SELECT Id, AccountId, UserId FROM AccountTeamMember WHERE AccountId IN :accIds AND UserId IN :oIds]) {
            teamMembers.put(teamMember.AccountId + '_' + teamMember.UserId, teamMember);
        }
        
        //System.debug('teamMember'+teamMembers);
        List<AccountTeamMember> teamMemList = new List<AccountTeamMember>(teamMembers.values());

        // DML OPERATIONS
        try {
            if (teamMemList.size() > 0) {
                delete teamMemList;
            }
        } catch (DmlException e) {
            System.debug('DML Exception: ' + e.getMessage());
        }
    }
    
    public static void handleOpportunityDelete(List<Opportunity> oldOpportunities) {
        User currentUser = [SELECT Id, Profile.Name FROM User WHERE Id = :UserInfo.getUserId() LIMIT 1];
        
        for (Opportunity opp : oldOpportunities) {
            if (opp.StageName == 'Closed Won' && !isAdmin(currentUser)) {
                opp.addError('Only administrators can delete Opportunities in Closed Won stage.');
            }
        }
    }

    // Function to check if the user is an admin.
    private static Boolean isAdmin(User user) {
        return user.Profile.Name == 'System Administrator';
    }
}
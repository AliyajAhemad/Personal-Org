public class DesignationTriggerhandler {
    public static void updateOpportunity(List<Designation__c> designationList){
        if(trigger.isexecuting){
            Set<Id> oppIdsForYes = new Set<Id>();
            Set<Id> oppIdsForNo = new Set<Id>();
            for(Designation__c des : designationList){
                if(des.type__c !=null && des.Doc_Attached__c != null){
                    if(des.opportunity__c != null){
                        if(des.type__c == '23456' && des.Doc_Attached__c == true ){
                            oppIdsForYes.add(des.opportunity__c);
                        }else{
                            oppIdsForNo.add(des.opportunity__c);
                        }
                    }
                }
        	}
        List<Opportunity> oppList = new List<Opportunity>();
        List<Opportunity> oppListYes = [select id,Is_Handoff_Attached__c from opportunity where id in :oppIdsForYes];
        List<Opportunity> oppListNo = [select id,Is_Handoff_Attached__c from opportunity where id in :oppIdsForNo];
        
            if(oppListYes.size() > 0){
                for(Opportunity opp:oppListYes){
                    opp.Is_Handoff_Attached__c = 'Yes';
                    oppList.add(opp);
                }
            }    
            if(oppListNo.size() > 0){
                for(Opportunity opp:oppListNo){
                    opp.Is_Handoff_Attached__c = 'No';
                    oppList.add(opp);
                }
            }
        
        
        try{
        	update oppList;
   		}catch(dmlException e){
        	System.debug('error : '+e.getMessage());
    	}
        
    }
    }
}
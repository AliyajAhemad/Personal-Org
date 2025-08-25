trigger DesignationTrigger on Designation__c (after insert ,after update) {
    DesignationTriggerhandler.updateOpportunity(trigger.new);
    /*    
    List<opportunity> updateOppList = new List<opportunity>();
    
    Set<Id> oppIds = new Set<Id>();
    
    for(Designation__c des : trigger.new){
        oppIds.add(des.Opportunity__c);
    }
    
    map<Id,Opportunity> oppMap =new map<Id,Opportunity>([select id,name,Is_Handoff_Attached__c from opportunity where id in :oppIds]);
    map<Id,Opportunity> desOppMap = new map<Id,Opportunity>();
    for(designation__c des : trigger.new){
        Id oppId = oppMap.get(des.Opportunity__c).id;
        Opportunity opp = oppMap.get(oppId);
        desOppMap.put(des.id,opp);
    }
    
    for(Designation__c des : trigger.new){
       if(des.type__c !=null && des.Doc_Attached__c != null){
        if(des.type__c == '23456' && des.Doc_Attached__c == true){
           Opportunity opp = desOppMap.get(des.id);
           opp.Is_Handoff_Attached__c = 'Yes';
           updateOppList.add(opp);
        }else{
           Opportunity opp = desOppMap.get(des.id);
           opp.Is_Handoff_Attached__c = 'No';
           updateOppList.add(opp);
        }  
    }
    }*/
}
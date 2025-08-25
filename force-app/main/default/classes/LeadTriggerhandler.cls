public class LeadTriggerhandler {
    public static void newDuplicateLead(List<Lead> leadList){
        List<Lead> existingLeadList = [select id,email from lead where email != null];
          for(Lead newLead : leadList){
             for(lead existingLead : existingLeadList){
                  if(existingLead.email == newLead.email){
                      newLead.addError('lead already exist, email : '+newLead.email);
                  }
              }
          }
    }
    public static void existingDuplicateLead(List<Lead> leadList,map<id,lead> leadOldMap){
        List<Lead> existingLeadList = [select id,email from lead where email != null];
          for(Lead updatedLead : leadList){
              String email = leadOldMap.get(updatedLead.id).email;
              if(updatedLead.email != email){
                 for(Lead l:existingLeadList){
                     if(l.email == updatedLead.email){
                         updatedLead.email.adderror('Lead with this email already exists');
                     }
                 }
              }
          }
    }
}
trigger OpportunityTrigger on Opportunity (after insert, after delete) {
    if(trigger.isafter){
        if(trigger.isinsert){
            OpportunityTriggerhandler.handleInsert(trigger.new);
        }else if(trigger.isdelete){
            OpportunityTriggerhandler.handleDelete(trigger.old);
        }
    }
}
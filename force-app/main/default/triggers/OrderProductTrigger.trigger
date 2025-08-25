trigger OrderProductTrigger on OrderItem (after insert,after delete,after update) {
    if(trigger.isafter){
        if(trigger.isinsert || trigger.isupdate){
            OrderProductTriggerHandler.handleDML(trigger.new);
        }else if(trigger.isdelete){
            OrderProductTriggerHandler.handleDML(trigger.old);
        }
    }
}
trigger OrderTrigger on Order (after insert,after update,before update) {
    if(trigger.isafter){
        if(trigger.isinsert){
            OrderTriggerHandler.handleOrderSchedules(trigger.new,false);
        }else if(trigger.isupdate){
            OrderTriggerHandler.handleOrderSchedules(trigger.new,true);
           //SYSTEM.DEBUG('AFTER UPDATE fIRED'+ trigger.new[0].TotalAmount); 
           //OrderTriggerHandler.handleUpdate(trigger.new);
        }
    }
}
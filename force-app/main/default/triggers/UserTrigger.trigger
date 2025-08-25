trigger UserTrigger on User (before update,before insert) {
    if(trigger.isBefore){
        if(trigger.isInsert || trigger.isUpdate){
            UserTriggerhandler.updateUser(trigger.new,trigger.oldmap);
        }
    }
}
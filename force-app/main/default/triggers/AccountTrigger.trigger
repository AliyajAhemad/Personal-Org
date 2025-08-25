trigger AccountTrigger on Account (before update, after update) {
    if(Trigger.isUpdate){
        if(Trigger.isBefore){
            AccountTriggerhandler.beforeUpdate(Trigger.new);
        }else if(Trigger.isAfter){
            AccountTriggerhandler.afterUpdate(Trigger.new);
        }
    }
}
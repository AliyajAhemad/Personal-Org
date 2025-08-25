trigger ContactTrigger on Contact (before insert) {
    if(trigger.isbefore && trigger.isinsert){
        ContactTriggerHandler.contactOtherPhoneAssignment(trigger.new);
    }
}
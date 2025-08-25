trigger CourseTrigger on Course__c (before insert,before update) {
    if(trigger.isbefore){
        if(trigger.isinsert || trigger.isupdate){
            CourseTriggerHandler.handleCourseInsertOrUpdate(trigger.new);
        }
    }
}
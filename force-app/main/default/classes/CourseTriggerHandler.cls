public class CourseTriggerHandler {
	public static void handleCourseInsertOrUpdate(Course__c[] Courses){
        for(Course__c c : Courses){
            if(c.price__c != null){
                    c.price__c *= 1.05;
            }
        }  	 
	}
}
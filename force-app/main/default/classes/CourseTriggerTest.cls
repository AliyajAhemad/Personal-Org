@isTest
public class CourseTriggerTest {
    
    @testSetup
    static void setupTestData() {
        // Create a list of new Course__c records for insertion
        List<Course__c> newCourses = new List<Course__c>{
            new Course__c(Course_Name__c = 'Course A', Price__c = 100.0),
            new Course__c(Course_Name__c = 'Course B', Price__c = 200.0),
            new Course__c(Course_Name__c = 'Course C', Price__c = 300.0)
        };
        insert newCourses;
    }
    
	@isTest
    static void testMultipleCourseInsert() {
        // Retrieve the inserted records
        List<Course__c> insertedCourses = [SELECT Id, Course_Name__c, Price__c FROM Course__c];

        // Verify that the prices have been updated for all records
        for (Course__c course : insertedCourses) {
            if (course.Course_Name__c == 'Course A') {
                System.assertEquals(105, course.Price__c);
            } else if (course.Course_Name__c == 'Course B') {
                System.assertEquals(210.0, course.Price__c);
            } else if (course.Course_Name__c == 'Course C') {
                System.assertEquals(315.0, course.Price__c);
            } 
        }
    }
    
    @isTest
    static void testMultipleCourseUpdate() {
        List<Course__c> courseList = [SELECT id,Price__c FROM Course__c];
       	for (Course__c course : courseList) {
            course.price__c = course.price__c + 100;
        }
		update courseList;
        // Verify that the prices have been updated for all records
        for (Course__c course : courseList) {
            Course__c refreshedCourse = [SELECT Price__c FROM Course__c WHERE Id = :course.Id LIMIT 1];
            course.price__c *= 1.05;
            System.assertEquals(course.Price__c, refreshedCourse.Price__c);
        }
    }
}
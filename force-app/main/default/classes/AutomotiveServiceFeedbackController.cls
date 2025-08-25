public class AutomotiveServiceFeedbackController {
 	public Feedback__c feedback { get; set; }
    public String recordId { get; private set; }
    public Contact con {get;set;}
    
    public AutomotiveServiceFeedbackController() {
        // Fetch the recordId from the URL parameter
        recordId = ApexPages.currentPage().getParameters().get('id');
        System.debug('recordId'+recordId);
        feedback = new Feedback__c();
        feedback.Account__c = recordId;
        if(recordId != null) {
            // Call a method or perform any logic that uses the recordId immediately
            processRecordId(recordId);
        }
    }
    
     private void processRecordId(String recordId) {
        // Your logic to process the recordId
        System.debug('Record ID: ' + recordId);
        con = [select id,Name from contact where accountId =: recordId];
        System.debug('con : '+con);
    }
    
    public void submitFeedback() {
        try {
            insert feedback;
            ApexPages.addMessage(new ApexPages.Message(ApexPages.Severity.INFO, 'Feedback submitted successfully.'));
            feedback = new Feedback__c();
        } catch (Exception e) {
            ApexPages.addMessage(new ApexPages.Message(ApexPages.Severity.ERROR, 'An error occurred while submitting feedback.'));
        }
    }
    
}
@RestResource(urlMapping='/accounts/*/contacts')
global with sharing class accountManager{

    @HttpGet
    global static List<contact> doGet() {
        RestRequest request = RestContext.request;
        String Id = request.requestURI.substringAfter('/accounts/').substringBefore('/contacts');
       	List<contact> contList = [select id,name from contact where accountid =:Id];
        return contList;
    }

    @HttpPost
    global static void doPost(String name, String description) {
        // Implement the logic to create a new record (Create operation)
    }

    @HttpPut
    global static void doPut(String id, String name, String description) {
        // Implement the logic to update a record (Update operation)
    }

    @HttpDelete
    global static void doDelete() {
        // Implement the logic to delete a record (Delete operation)
    }
}
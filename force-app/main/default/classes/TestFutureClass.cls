public with sharing class TestFutureClass {
    @future(callout=true)
    public static void testFutureMethod() {
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        request.setEndpoint('https://gorest.co.in/public/v2/users');
        request.setMethod('GET');
        HttpResponse response = http.send(request);
        System.debug('Response: ' + response.getBody());
    }
}
public class HitApi {
    Static String endpoint = 'https://api.restful-api.dev/objects';
    public static void getMethod(){
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        request.setEndpoint(endpoint);
        request.setMethod('GET');
        HttpResponse response = http.send(request);
        System.debug(response.getBody());
    }
    
    public static void getMethodById(string objId){
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        request.setEndpoint(endpoint+'?id='+objId);
        request.setMethod('GET');
        HttpResponse response = http.send(request);
        System.debug(response.getBody());
    }
    
    public static void postMethod(){
        Http http =new Http();
        HttpRequest request = new HttpRequest();
        request.setEndpoint(endpoint);
        request.setMethod('POST');
        request.setHeader('Content-Type', 'application/json;charset=UTF-8');
        request.setBody('{"name": "Aliyaj","data": {"year": 2020,"price": 184.99,"CPU model": "Intel Core i9","Hard disk size": "1 TB"}}');
        HttpResponse response = http.send(request);
        System.debug(response);
        System.debug(response.getBody());
    }
    
    public static void putMethod(String ObjId){
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        request.setEndpoint(endpoint+'/'+ObjId);
        request.setMethod('PUT');
        request.setBody('{"name": "Arevik Aliyaj Ahemad","data": {"year": 2020,"price": 184.99,"CPU model": "Intel Core i9","Hard disk size": "1 TB"}}');
        request.setHeader('Content-Type', 'application/json;charset=UTF-8');
        HttpResponse response = http.send(request);
        System.debug(response.getBody());   
    }
    
    public static void patchMethod(String ObjId){
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        request.setEndpoint(endpoint+'/'+ObjId);
        request.setMethod('PATCH');
        request.setBody('{"name": "Aliyaj Ahemad"}');
        request.setHeader('Content-Type', 'application/json;charset=UTF-8');
        HttpResponse response = http.send(request);
        System.debug(response.getBody());   
    }
    
    public static void deleteMethod(String ObjId){
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        request.setEndpoint(endpoint+'/'+ObjId);
        request.setMethod('DELETE');
        HttpResponse response = http.send(request);
        System.debug(response.getBody());
    }
    
    public static void optionMethod(){
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        request.setEndpoint(endpoint);
        request.setMethod('OPTIONS');
        HttpResponse response = http.send(request);
        System.debug(response);
        List<String> keys = new List<String>(response.getHeaderKeys());
        System.debug(response.getHeader(keys[0]));
    }
    
    public static void headMethod(){
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        request.setEndpoint(endpoint);
        request.setMethod('HEAD');
        HttpResponse response = http.send(request);
        System.debug(response);
    }
    
     public static void connectMethod(){
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        request.setEndpoint(endpoint);
        request.setMethod('CONNECT');
        HttpResponse response = http.send(request);
        System.debug(response);
    }
    
    
}
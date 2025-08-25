@RestResource(urlMapping='/Opportunities/*')
global with sharing class OpportunityManager {
   /** @HttpGet
    global static List<Opportunity> getOpportunities(){
        List<Opportunity> result = new List<Opportunity>([select id,name from opportunity]);
        return result;
    }*/
    
    @HttpGet
    global static List<Opportunity> getOpportunitiesById(){
        RestRequest request = RestContext.request;
        String oppId = request.requestURI.substring(request.requestURI.LastIndexOf('/')+1);
        List<Opportunity> result = new List<Opportunity>([select id,name from opportunity where id =: oppId]);
        return result;
    }
    
    @HttpPost
    global static Id createOpportunity(String name,String StageName , Date CloseDate){
        Opportunity opp = new Opportunity(
            name = name,
            StageName = StageName,
            CloseDate = CloseDate
        );
        insert opp;
        return opp.id;
    }
    
}
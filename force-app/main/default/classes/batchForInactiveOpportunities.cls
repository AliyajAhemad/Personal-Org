public class batchForInactiveOpportunities implements Database.Batchable<sObject>{
    Map<Id,List<Opportunity>> oppOwnerMap = new Map<Id,List<Opportunity>>();
    Map<Id,List<Opportunity>> managerMap = new Map<Id,List<Opportunity>>();
    
	public Database.QueryLocator start(Database.BatchableContext bc){
      String query = 'SELECT Id FROM Opportunity';
      return Database.getQueryLocator(query);
   }

   public void execute(Database.BatchableContext bc, List<Opportunity> scope){
       for(Opportunity opp : scope){
           if(oppOwnerMap.containsKey(opp.OwnerId))
               	oppOwnerMap.get(opp.OwnerId).add(opp);
           else
               oppOwnerMap.put(opp.OwnerId,new List<Opportunity>{opp});
           
           if(managerMap.containsKey(opp.Owner.managerId))
               	oppOwnerMap.get(opp.Owner.managerId).add(opp);
           else
               oppOwnerMap.put(opp.Owner.managerId,new List<Opportunity>{opp});
       }
   }

   public void finish(Database.BatchableContext bc){
       List<Messaging.SingleEmailMessage> messageList = new List<Messaging.SingleEmailMessage>();
       
       for(Id ownerId : oppOwnerMap.keySet()){
           	String ownerName = oppOwnerMap.get(ownerId)[0].Owner.name;
           	Integer oppCount = oppOwnerMap.get(ownerId).size();
           	String ownerEmail = oppOwnerMap.get(ownerId)[0].Owner.Email;
           	String emailBody = 	'Hi'+ ownerName +','+
                				'We have found ' + oppCount + ' Inactive opportunities please work upon them';
           	Messaging.SingleEmailMessage message = new Messaging.SingleEmailMessage();
       		message.setPlainTextBody(emailBody);
           	message.toAddresses = new String[]{ownerEmail};
			message.setSaveAsActivity(false);
           
           	messageList.add(message);
       }
       
       for(Id ownerId : managerMap.keySet()){
           	String ownerName = oppOwnerMap.get(ownerId)[0].Owner.name;
           	Integer oppCount = oppOwnerMap.get(ownerId).size();
           	String ownerEmail = oppOwnerMap.get(ownerId)[0].Owner.Email;
           	String emailBody = 	'Hi'+ ownerName +','+
                				'We have found ' + oppCount + ' Inactive opportunities of your team';
           	Messaging.SingleEmailMessage message = new Messaging.SingleEmailMessage();
       		message.setPlainTextBody(emailBody);
           	message.toAddresses = new String[]{ownerEmail};
			message.setSaveAsActivity(false);
           
           	messageList.add(message);
       }
   }
}
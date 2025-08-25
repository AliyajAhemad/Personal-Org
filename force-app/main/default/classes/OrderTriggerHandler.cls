public class OrderTriggerHandler {
    public static void handleOrderSchedules(List<Order> newOrderList,Boolean value){
        
       	List<Account_Order_Schedule__c> neworderSchedulesList = new List<Account_Order_Schedule__c>();
    	List<Account_Order_Schedule__c> updateorderSchedulesList = new List<Account_Order_Schedule__c>();
        
       for(Order accOrder: newOrderList){
        //fetching related orderSchedules
        List<Account_Order_Schedule__c> orderSchedules= [select id,start_date__c,end_date__c,Total_Amount__c from Account_Order_Schedule__c where account__c =: accOrder.AccountId and start_date__c <= :accOrder.EffectiveDate and end_date__c >=: accOrder.EffectiveDate];
       	System.debug('orderSchedules size : '+orderSchedules);
        
        Integer year = accOrder.CreatedDate.year();
    	Integer month = accOrder.CreatedDate.month();
        //Fetching related orders
        List<Order> orderList = [select id,TotalAmount from order where accountid =:accOrder.AccountId and CALENDAR_MONTH(createddate) =: month and CALENDAR_YEAR(createddate) =: year];
        System.debug('orderList size : '+orderList);
        if(orderList.size() > 0){
            Decimal totalAmount=0;
            for(Order oList : orderList){
                totalAmount += oList.TotalAmount;
            }
           if(value == true){
                System.debug('Update trigger');  	
                //Order updatedOrd = [select id,totalAmount from order where id =:accOrder.id];
                //totalAmount += updatedOrd.TotalAmount;
            }else{
                System.debug('Insert Trigger');
            }
			
            if(orderSchedules.size() > 0 ){
                for(Account_Order_Schedule__c OS : orderSchedules){
                    OS.Total_Amount__c = totalAmount;
                    updateorderSchedulesList.add(OS);
                }
            }else{
                Account_Order_Schedule__c AOS = new Account_Order_Schedule__c();
                AOS.Account__c = accOrder.AccountId;
                AOS.Total_Amount__c = totalAmount ;
                neworderSchedulesList.add(AOS);
            }            
        }else{   
            if(orderSchedules.size() > 0 ){
                for(Account_Order_Schedule__c OS : orderSchedules){
                    OS.Total_Amount__c = accOrder.TotalAmount;
                    updateorderSchedulesList.add(OS);
                }
            }else{
                Account_Order_Schedule__c AOS = new Account_Order_Schedule__c();
                AOS.Account__c = accOrder.AccountId;
                AOS.Total_Amount__c = accOrder.TotalAmount;
                neworderSchedulesList.add(AOS);
            }
        }
    }
    /*
    System.debug('before insert ---------------');
    for(Account_Order_Schedule__c aos :  neworderSchedulesList){
        System.debug(aos);
    }*/
    if(neworderSchedulesList.size()>0){
        insert neworderSchedulesList;    
    }

    /*
    System.debug('after insert ---------------');
    for(Account_Order_Schedule__c aos :  neworderSchedulesList){
        System.debug(aos);
    }*/
    if(updateorderSchedulesList.size()>0){
         update updateorderSchedulesList;
    } 
    }
    /*
    public static void handleUpdate(List<Order> newOrderList){
        for(Order ord : newOrderList){
        	List<OrderItem> OrdItem = [select product2id,Product2.name,quantity,ListPrice,TotalPrice from OrderItem where OrderId =:ord.id ]; 	
        	DECIMAL totalAmt = 0;
            for(OrderItem OI :OrdItem){
                totalAmt += OI.TotalPrice;
            }
            
        }
    }*/
}
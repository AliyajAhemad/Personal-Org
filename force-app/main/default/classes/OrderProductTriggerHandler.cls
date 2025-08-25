public class OrderProductTriggerHandler {
    public static void handleDML(List<OrderItem> orderItemList ){
        
		Set<Id> OrderIds = new Set<Id>();
        Set<Id> AccountIds = new Set<Id>();
        for(OrderItem ordItem: orderItemList){
        	OrderIds.add(ordItem.OrderId);
    	}
        
        List<Order> OrdersList = [select Id,TotalAmount,CreatedDate, AccountId,EffectiveDate from Order where id in: OrderIds];
        
    	List<Account_Order_Schedule__c> orderSchedulesList = new List<Account_Order_Schedule__c>();
 		
        for(Order ord: OrdersList){
        	AccountIds.add(ord.accountid);
    	}
        
        Map<Id, List<Order>> ordMap = new Map<Id, List<Order>>();
		List<Order> ordList = [SELECT Id, AccountId,createddate,totalamount FROM Order where accountid in: AccountIds];

		for (Order ord : ordList) {
    		if (ordMap.containsKey(ord.AccountId)) {
        	ordMap.get(ord.AccountId).add(ord);
    	} else {
        	ordMap.put(ord.AccountId, new List<Order>{ord});
    	}
		}
        
        Map<Id,List<Account_Order_Schedule__c>> AOSMap = new Map<id,List<Account_Order_Schedule__c>>();
        List<Account_Order_Schedule__c> AOSList =[SELECT Id,account__c,start_date__c,end_date__c,total_amount__c FROM Account_Order_Schedule__c where account__c in: AccountIds];
		for (Account_Order_Schedule__c aos : AOSList) {
    		if (AOSMap.containsKey(aos.account__c)) {
        	AOSMap.get(aos.Account__c).add(aos);
    	} else {
        	AOSMap.put(aos.Account__c, new List<Account_Order_Schedule__c>{aos});
    	}
		}
        for (Order accOrder : OrdersList) {
            Integer year = accOrder.CreatedDate.year();
            Integer month = accOrder.CreatedDate.month();
			Decimal totalAmount = 0;
           	List<Order> orderList = ordMap.get(accOrder.AccountId);
            for(Order ord : orderList){
                Integer ordyear = ord.CreatedDate.year();
            	Integer ordmonth = ord.CreatedDate.month();
                if(ord.AccountId == accOrder.AccountId && ordmonth == month && ordyear == year){
                    totalAmount +=ord.totalAmount;
                }
            }
           	List<Account_Order_Schedule__c> orderSchedules = AOSMap.get(accOrder.AccountId);
            if (orderSchedules.isEmpty()) {
                Account_Order_Schedule__c AOS = new Account_Order_Schedule__c();
                AOS.Account__c = accOrder.AccountId;
                AOS.Total_Amount__c = totalAmount;
                orderSchedulesList.add(AOS);
            } else {
                for(Account_Order_Schedule__c aos: orderSchedules){
                    if(aos.Account__c == accOrder.AccountId && aos.Start_Date__c < accOrder.EffectiveDate && aos.End_Date__c > accOrder.EffectiveDate){
                        aos.Total_Amount__c = totalAmount; 
                        orderSchedulesList.add(aos);
                    }
                }
            }
		}

        upsert orderSchedulesList;     
    }
}
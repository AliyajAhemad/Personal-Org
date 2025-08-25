public class createOrderThroughWhatsappChannel {
    public class Input {
        @InvocableVariable()
        public String serializedOrderItems;
        @InvocableVariable()
        public Date EffectiveDate;
        @InvocableVariable()
        public Account ShippingDetails;
        @InvocableVariable()
        public String OrderType;
        @InvocableVariable()
        public String subscriptionOption;
    }
    
 	@InvocableMethod(label='place Order')
    public static void createOrder(List<Input> Inputs) {
        System.debug('EffectiveDate :: '+Inputs[0].EffectiveDate);
        System.debug('ShippingDetails.ShippingStreet :: '+Inputs[0].ShippingDetails.ShippingStreet);
        System.debug('OrderType :: '+Inputs[0].OrderType);
        System.debug('subscriptionOption :: '+Inputs[0].subscriptionOption);
        
        System.debug('serializedOrderItems :: '+Inputs[0].serializedOrderItems);
        List<OrderItem> deserializedItems = (Inputs[0].serializedOrderItems == null) 
        ?  null
        : (List<OrderItem>)JSON.deserialize(Inputs[0].serializedOrderItems, List<OrderItem>.class);
        
        System.debug('deserializedItems :: '+deserializedItems);
        
        Account acc = [select id from account limit 1];
        Pricebook2 pb2 = [select Id, Name, IsActive from PriceBook2 where IsStandard=True LIMIT 1];
        System.debug('pb2 :: '+pb2);

        Order newOrder = new Order();
        
        newOrder.Status = 'Draft';
        newOrder.AccountId = acc.Id;
        newOrder.EffectiveDate = Inputs[0].EffectiveDate;
        newOrder.Pricebook2Id = pb2.Id;
        newOrder.ShippingStreet = Inputs[0].ShippingDetails.ShippingStreet;
        newOrder.Type = Inputs[0].OrderType;
        if(Inputs[0].OrderType != 'One Time Order'){
            newOrder.subscription_type__c = Inputs[0].subscriptionOption;
        }
        insert newOrder;
        System.debug('newOrder :: '+newOrder);
        
        Set<Id> productIds = new Set<Id>();
        
        for (OrderItem item : deserializedItems) {
             productIds.add(item.Product2Id);
        }
        System.debug('productIds :: '+productIds);
        
        List<PricebookEntry> priceBookEntries = [select id,Product2Id,Pricebook2Id,unitPrice from PricebookEntry where Product2Id in : productIds AND Pricebook2Id =: pb2.Id];
        System.debug('priceBookEntries :: '+priceBookEntries);
        
        Map<String, PricebookEntry> pricebkMap = new Map<String, PricebookEntry>();
        for(PricebookEntry pbe: priceBookEntries){
            pricebkMap.put(pbe.Pricebook2Id + '-' + pbe.Product2Id,pbe);
        }
        
        for (OrderItem item : deserializedItems) {
            item.OrderId = newOrder.Id;
            if(pricebkMap.containsKey(pb2.Id + '-' + item.Product2Id)){
                item.PricebookEntryId = pricebkMap.get(pb2.Id + '-' + item.Product2Id).id;
                item.UnitPrice = pricebkMap.get(pb2.Id + '-' + item.Product2Id).UnitPrice;
            }
        }
        
        System.debug('before insertion - deserializedItems :: '+deserializedItems);
        
        try{
                insert deserializedItems;
                System.debug('after insertion - deserializedItems :: '+deserializedItems);
                Order ord = [select id,Status from Order where id =: newOrder.id];
                ord.Status = 'Activated';
                update ord;
                System.debug('ord'+ord);
        }catch(dmlException e){
            System.debug('Insertion Error :: '+e.getMessage());
        }
    }

}
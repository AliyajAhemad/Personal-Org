public class getOrderItemsDetails {
	public class Input {
        @InvocableVariable()
        public String serializedOrderItems;
    }
    
	@InvocableMethod()
    public static List<String> getOrderItemsDetails(List<Input> Inputs) {
        System.debug('Inputs ::'+Inputs);
        //String OrderItemProduct = Inputs[0].orderItemObj.Product2Id;
        //Decimal OrderItemQuentity = Inputs[0].orderItemObj.Quantity;
        //System.debug('OrderItemProduct :: '+OrderItemProduct);
        //System.debug('OrderItemQuentity :: '+OrderItemQuentity);
        
        String serializedOrderItems = Inputs[0].serializedOrderItems;
		List<OrderItem> deserializedItems = (Inputs[0].serializedOrderItems == null) 
        ? new List<OrderItem>() 
        : (List<OrderItem>)JSON.deserialize(Inputs[0].serializedOrderItems, List<OrderItem>.class);
		
        String displayText = '';

        for (OrderItem item : deserializedItems) {
            Product2 product = [select id,Name from Product2 where id =: item.Product2Id];
            displayText += 'Product: ' + product.Name + ' | Quantity: ' + item.Quantity + '\n';
        }
        
        System.debug('Formatted Information:\n' + displayText);
        
        return new List<String>{displayText};
    }
}
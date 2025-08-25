public class AddOrderItem {
 	public class Input {
        @InvocableVariable()
        public Integer quantity;
        @InvocableVariable()
        public product2 pro;
        @InvocableVariable()
        public String serializedOrderItems;
    }
    
    public class Output { 
        @InvocableVariable()
        public String serializedOrderItems;
        @InvocableVariable()
        public List<OrderItem> OrderItemList;
    }

    @InvocableMethod(label='Add Product Item')
    public static List<Output> addProductItem(List<Input> Inputs) {

        List<OrderItem> deserializedItems = (Inputs[0].serializedOrderItems == null) 
        ? new List<OrderItem>() 
        : (List<OrderItem>)JSON.deserialize(Inputs[0].serializedOrderItems, List<OrderItem>.class);
          
        System.debug('Inputs ::'+Inputs);
        System.debug('quantity ::'+Inputs[0].quantity);
        System.debug('product ::'+Inputs[0].pro.Id);
        System.debug('serializedOrderItems ::'+Inputs[0].serializedOrderItems);
        
        // Add a new product with the specified quantity
        OrderItem newOrderItem = new OrderItem();
        newOrderItem.Quantity = Inputs[0].quantity; 
        newOrderItem.Product2Id = Inputs[0].pro.Id; 
        deserializedItems.add(newOrderItem);

        // Serialize the updated list of order items to JSON
        String serializedOrderItems = JSON.serialize(deserializedItems);

        // Log the serialized JSON
        System.debug('Updated Serialized OrderItems :: ' + serializedOrderItems);

         // Create an Output instance and populate its fields
        Output outputResult = new Output();
        outputResult.serializedOrderItems = serializedOrderItems;
        outputResult.orderItemList = deserializedItems;

        // Return a list containing the updated serialized JSON
        List<Output> resultList = new List<Output>();
        resultList.add(outputResult);

        return resultList;

    }
}
public class OneTimeOrderDetail {
    
    public class Input {
        @InvocableVariable()
        public Order orderObj;
    }
    
	@InvocableMethod(label='get One Time Order Details')
    public static List<String> getOrderDetails(List<Input> Inputs) {

        System.debug('Inputs ::'+Inputs);
        String OrderStatus = Inputs[0].orderObj.Status;
        String htmlString = '<div class="slds-wrap slds-grid">' +
                            '<div class="slds-col slds-size--1-of-2" style="border: 1px solid black;">' +
                                '<p><strong>Total Amount:</strong> ' + OrderStatus + '</p>' +
                            '</div>' +
                        '</div>';

        // Return a list containing the updated serialized JSON
        List<String> resultList = new List<String>();
        resultList.add(htmlString);
        System.debug('resultList :: '+resultList);
        return resultList;

    }
}
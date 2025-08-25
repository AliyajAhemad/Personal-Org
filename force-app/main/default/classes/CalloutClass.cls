public class CalloutClass {
	@future(callout = true)
    public static void makeCallout(){
        HttpRequest request = new HttpRequest ();
        request.setEndPoint('');
        request.setMethod('');
    }
}
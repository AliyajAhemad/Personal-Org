public class GetRecords {
    public static void fun(){
		Account acc=new Account(name='apex');
        try{
            insert acc;
        }catch(DmlException e){
            System.debug(''+e);
        }
    }
}
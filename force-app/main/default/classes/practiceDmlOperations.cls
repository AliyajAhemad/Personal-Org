public class practiceDmlOperations {
    public static void getRecords(){
        List<Account> acc = [select id,name from account];
    }
}
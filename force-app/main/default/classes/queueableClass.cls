public class queueableClass implements Queueable {
    public void execute(QueueableContext context){
        Account a = new Account();
        a.name = 'queueable account';
    }
}
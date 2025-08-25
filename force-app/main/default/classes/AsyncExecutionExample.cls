public class AsyncExecutionExample implements Queueable {
    public void execute(QueueableContext context){
        System.debug(AsyncInfo.getCurrentQueueableStackDepth());
    }
}
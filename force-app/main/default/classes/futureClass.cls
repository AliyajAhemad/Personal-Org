public class futureClass {
    @future
    public static void futureMethod(){
        for(Integer i=0;i<100000000;i++){

        }
        System.debug('futureMethod');
    }
    
    public static void classMethod(){
        System.debug('class Method');
        futureMethod();
    }
}
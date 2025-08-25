public class firstFutureClass {
	@future
    static void firstMethod(){
        for(Integer i;i<10000000;i++)
        {
            for(Integer j;j<1000;j++){
                
            }
        }
        System.debug('firstMethod');
    }
    
    @future
    static void secondMethod(){
        for(Integer i;i<10000000;i++)
        {
            for(Integer j;j<1000;j++){
                
            }
        }
        System.debug('secondMethod');
    }
    
    public static void thirdMethod(){
        secondMethod();
        firstMethod();
        System.debug('thirdMethod');
    }
}
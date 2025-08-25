public class ApexExternalClass {
     abstract class firstClass{
         void method(){
            System.debug('innerClass method');
        }
    }
    class secondClass extends firstClass{
        
    }
    
}
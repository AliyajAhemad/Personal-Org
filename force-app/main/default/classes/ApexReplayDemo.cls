public class ApexReplayDemo {
    public static void sampleMethod(){
       List<Account> accountList = [Select id from account WITH SECURITY_ENFORCED];
       System.debug('accountList size : '+ accountList.size());
    }

    public static void getFullName(){
        String firstName = 'Rohit';
        String lastName = 'Kumar';
        String fullName = firstName + ' ' + lastName;
        System.debug('FullName: '+fullName);

        //Step 1
        //To add breakpoint's point the line where u want to add breakpoint, open command pallate(press ctr+shift+p) and select 'Toggle Checkpoint'
        //A red dot will appear on the line where you want to add breakpoint. Click on the red dot to set the checkpoint.
         
        //Step 2
        //once you add checkpoints update it in org
        //to do so open command pallate and select 'Update Checkpoints in Org'

        //Step 3
        //Turn or Apex Debug logs for replay debugger from command pallet
        
        //Step 4
        //To get the debug log's open command pallate and select 'Get Apex Debug Logs'

        //Step 5
        //now to execute replay debugger select 'Launch Apex Replay Debugger with Last log file'

    }
}
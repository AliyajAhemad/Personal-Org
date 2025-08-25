global class dmlOperations implements Schedulable {
    global void execute(SchedulableContext SC){
    }
    public static void insertRecords(){
        Account newAcc = new Account(name='arevik',phone = '9021743879');
        try{
            insert newAcc;
        }catch(DmlException e){
            System.debug(''+e);
        }
    }
    public static void updateRecords(){
       Account acc = [select id,name,phone from account where name = 'arevik'];
        acc.phone = '911';
        try{
            update acc;
        }catch(DmlException e){
            System.debug(''+e);
        }
    }
    public static void deleteRecords(){
        Account acc = [select id from account where name ='apex'];
        try{
            delete acc;
        }catch(DmlException e){
            System.debug(''+e);
        }
    }
       public static void retrieveRecords(){
        Account acc = [select id from account where name='apex'];
        try{
            undelete acc;
            System.debug('Successfully Retrieved Records');
        }catch(DmlException e){
            System.debug(''+e);
        }
    }
    
    public static void insertUpdateRecords(){
       List<Account> newAccs = new List<Account>();
        newAccs.add(new Account(name='one',phone='9021743879'));
        newAccs.add(new Account(name='two'));
        try{
            upsert newAccs;
        }catch(DmlException e){
            System.debug(''+e);
        }
    }
    
    public static void mergeRecords(){
       List<Account> accs=[select id,name from account where name='one'];
        try{
            merge accs[0] accs[1];
            System.debug('Merged Successfully');
        }catch(DmlException e){
            System.debug(''+e);
        }
    }
}
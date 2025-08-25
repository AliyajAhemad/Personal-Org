trigger otherPhoneAssignment on Contact (before insert) {
    for(Contact con : trigger.new){
        if(con.otherphone == null &&con.accountid != null){
            Account acc = [select id,phone from account where id = : con.accountid];
            con.otherphone = acc.phone;
        }
    }
}
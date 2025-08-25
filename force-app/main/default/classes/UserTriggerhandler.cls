public class UserTriggerhandler {

    public static void updateUser(List<User>userList, map<Id,User>userMap){
        Group grp = [select Id, Name from Group where Name =: 'Admins'];
        Profile p = [select id from Profile where name ='System Administrator'];
        for(User use : userList){
            if((use.IsActive != userMap.get(use.Id).isActive) || use.ProfileId != userMap.get(use.Id).profileId){
                if(use.IsActive == true && use.ProfileId == p.id ){
                    GroupMember grpMem = new GroupMember();
                    grpMem.UserOrGroupId = use.Id;
                    grpMem.GroupId = grp.Id;
                    try{
                        insert grpMem; 
                    }catch(dmlException e){
                        System.debug('Member insertion error : '+e.getMessage());
                    }
                    
                }else{
                    GroupMember grpMem = [select id from GroupMember where UserOrGroupId = :use.id and groupId = :grp.Id];
                    try{
                        delete grpMem;
                    }catch(dmlException e){
                        System.debug('Member deletion error : '+e.getMessage());
                    }
                }
            }
        }
        
    }
    public static void putGroupRecord(User userList,map<Id,User>userMap){
          
    }
}
trigger Deletecon on Contact (before insert) {
       List<contact> deleteCon = new List<contact>();

    List<contact> existingCon=[select id, email from contact where email !=null ];
    for(contact insertedCont:trigger.new){
        if(insertedCont.email != null){
            for(contact con:existingCon){
            if(con.email == insertedCont.email){
                deleteCon.add(con);
                break;
            }
        }
        }
    }

    try{
        if(deleteCon.size() == 0){
            System.debug('no duplicate found');
            System.debug('insert Successfully');
        }else{
            delete deleteCon;
            System.debug('deleted Successfully');
            }
    }catch(dmlException e){
        System.debug('error : '+e.getMessage());
    }
}
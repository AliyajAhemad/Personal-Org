({
    
	doInit : function(component, event, helper) {

		var actionOne = component.get("c.getAccount");
        actionOne.setCallback(this,function(response){
            var state= response.getState();
            if(state === "SUCCESS"){
                component.set("v.fetchedAccount",response.getReturnValue());
                //console.log('value ------------');
               // console.log(response.getReturnValue());
            }
        });

        $A.enqueueAction(actionOne);
              
        var actionTwo = component.get("c.getContacts");
        actionTwo.setCallback(this,function(response){
            var state= response.getState();
            if(state === "SUCCESS"){
                component.set("v.contactList",response.getReturnValue());
                console.log('contacts value ------------');
                console.log(response.getReturnValue());
            }
        });
        $A.enqueueAction(actionTwo);
       
	}
})
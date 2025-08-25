({
	doInit : function(component, event, helper) {
		var action = component.get("c.getAccounts");
        action.setCallback(this,function(response){
            var state= response.getState();
            if(state === "SUCCESS"){
                component.set("v.accList",response.getReturnValue());
                console.log('value ------------');
                console.log(response.getReturnValue());
            }
        });
        $A.enqueueAction(action);
	}
})
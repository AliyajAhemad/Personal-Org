({
     doInit : function(component, event, helper) {
        let action = component.get("c.getAccounts");
        action.setCallback(this, function(response)
                           {
                               let state = response.getState();
                               if(state=='SUCCESS')
                               {
                                   component.set("v.accounts",response.getReturnValue());
                               }
                               else
                               {
                                   console.log('Failed to Retrieve To Accounts');
                               }
                           });
        $A.enqueueAction(action);
    }
})
({

	doInit : function(component, event, helper) {
		//component.set("v.val","demo value from components controller")
        var data = {'name':'Test name',
                    'email':'test@test.com'};
        component.set("v.jsObject",data);
        
        component.set("v.userData",
                      {
                          'myString1' : 'StringValue',
                          'myInteger1':2021
                      })
    	var demoList = [
            {
                'name' :'aliyaj',
                'age' : 22
                
            },
            {
                'name':'arbaj',
                'age':23
            }
        ]
        component.set("v.objectlistDemo",demoList);
        
    }
    
    //handleClick :function(component,event,helper){
//    	component.set("v.Message","Aliyaj");
	//}
})
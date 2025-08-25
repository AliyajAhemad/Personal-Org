({
    doInit : function(component, event, helper) {
		component.set("v.variable","funtion Started")
	},
	function1 : function(component, event, helper) {
		//component.set("v.variable","button1")
       // var btn = event.getSource();
       // var msg = btn.get("v.label");
        component.set("v.variable",event.getSource().get("v.label"));
	},
    function2 : function(component, event, helper) {
		component.set("v.variable","button2")
	}
})
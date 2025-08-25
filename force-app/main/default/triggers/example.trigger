trigger example on Order (after update) {
    for(Order o:trigger.new){
      /* Order ord=[select id,totalamount from order where id =: o.id ];
       System.debug('value : '+ord.totalamount);*/
       System.debug('new Value :'+o.totalamount);
      // System.debug('old value :'+trigger.oldmap.get(o.id).totalamount);  
    }
}
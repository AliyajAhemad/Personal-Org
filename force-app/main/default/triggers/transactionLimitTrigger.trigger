trigger transactionLimitTrigger on Transaction__c (before insert) {
    Transaction__c t=Trigger.new[0];
    
    Bank_Account__c relatedBankAccount = [select id,TransactionLimit__c from bank_account__c where id=:t.Bank_Account__c];
    
    AggregateResult result = [select sum(transaction_Amount__c)totalamount from Transaction__c where createddate=today and Bank_Account__c=:t.Bank_Account__c];

    Decimal TransactionTotal = (Decimal)result.get('totalamount');
    if(TransactionTotal==null){
    TransactionTotal=0;
    }
 
    if((relatedBankAccount.TransactionLimit__c-TransactionTotal)<t.transaction_amount__c)
    {
   
    t.addError('Your daily transaction limit exided, please try with lower value!!');
    }
}
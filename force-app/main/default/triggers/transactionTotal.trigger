trigger transactionTotal on Transaction__c (before insert) {
	string totalTransaction = 'select sum(Transaction_Amount__c) from Transaction__c where CreatedDate = TODAY';
    
}
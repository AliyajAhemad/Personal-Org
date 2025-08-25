trigger LeadTrigger on Lead (after update,before update) {
    List<Lead> newLeads = trigger.new;

	Set<Id> convertedAccountIds = new Set<Id>();

	Set<Id> convertedContactIds = new Set<Id>();

	Set<Id> convertedOpportunityIds = new Set<Id>();

	for (Lead l : newLeads) {
		System.debug('Lead::::'+l);
		if (l.convertedAccountId != null) {

			convertedAccountIds.add(l.convertedAccountId);

		}

		if (l.convertedContactId != null) {

			convertedContactIds.add(l.convertedContactId);

		}

		if (l.convertedOpportunityId != null) {

			convertedOpportunityIds.add(l.convertedOpportunityId);

		}
        
        System.debug('convertedAccountIds : '+convertedAccountIds);
        System.debug('convertedContactIds : '+convertedContactIds);
        System.debug('convertedOpportunityIds : '+convertedOpportunityIds);


	}
}
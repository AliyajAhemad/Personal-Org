trigger ProductTrigger on Product2 (after insert) {
    system.debug(trigger.new);
}
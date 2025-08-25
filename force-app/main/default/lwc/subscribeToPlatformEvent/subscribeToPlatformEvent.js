import { LightningElement } from 'lwc';
import { subscribe, unsubscribe, onError } from 'lightning/empApi';

export default class SubscribeToPlatformEvent extends LightningElement {

    channelName = '/event/Test__e';
    isSubscribeDisabled = false;
    isUnsubscribeDisabled = !this.isSubscribeDisabled;
    subscription = {};
    listEvents;
    columns = [   
        { label: 'Serial No', fieldName: 'SerialNo' }, 
        { label: 'Replay Id', fieldName: 'ReplayId' }, 
        { label: 'Schema', fieldName: 'Schema' }
    ];

    connectedCallback() {   

        this.registerErrorListener();      

    }

    handleSubscribe() {
        
        const messageCallback = ( response ) => {
            console.log( 'New message received: ', JSON.stringify( response ) );
            let val =  { 
                'SerialNo' : response.data.payload.Serial_No__c, 
                'Schema' : response.data.schema, 
                'ReplayId' : response.data.event.replayId
            };
            console.log( 'Val is ' + JSON.stringify( val ) );
            console.log( 'Events before assignment are ' + JSON.stringify( this.listEvents ) );
            
            if ( this.listEvents ) {
                this.listEvents = [ ...this.listEvents,  val ];
            } else {
                this.listEvents = [ val ];
            }

            console.log( 'Events after assignment are ' + JSON.stringify( this.listEvents ) );
        };

        subscribe( this.channelName, -1, messageCallback ).then( response => {
            console.log( 'Subscription request sent to: ', JSON.stringify( response.channel ) );
            this.subscription = response;
            this.toggleSubscribeButton( true );
        });

    }

    handleUnsubscribe() {

        this.toggleSubscribeButton( false );

        unsubscribe( this.subscription, response => {
            console.log( 'unsubscribe() response: ', JSON.stringify( response ) );
        });

    }

    toggleSubscribeButton( enableSubscribe ) {

        this.isSubscribeDisabled = enableSubscribe;
        this.isUnsubscribeDisabled = !enableSubscribe;

    }

    registerErrorListener() {

        onError( error => {
            console.log( 'Received error from server: ', JSON.stringify( error ) );
        });

    }

}
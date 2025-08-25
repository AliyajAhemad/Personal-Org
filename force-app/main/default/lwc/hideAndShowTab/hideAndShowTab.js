import { LightningElement } from 'lwc';

export default class HideAndShowTab extends LightningElement {

    tabOneBool;
    tabTwoBool;

    handleClick( event ) {

        let buttonClicked = event.target.label;

        switch( buttonClicked ) {

            case 'Show Tab 1':
                this.tabOneBool = true;
                break;

            case 'Show Tab 2':
                this.tabTwoBool = true;
                break;

            case 'Hide Tab 1':
                this.tabOneBool = false;
                break;

            case 'Hide Tab 2':
                this.tabTwoBool = false;
                break;
            
        }

    }

}
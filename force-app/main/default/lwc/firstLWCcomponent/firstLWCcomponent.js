import { LightningElement } from 'lwc';
export default class FirstLWCcomponent extends LightningElement {
    message = 'Aliyaj ahemad';
    object = {
        name :'Aliyaj',
        age : 22
    }

    varList =[
        {
        name :'Aliyaj',
        age : 22
        },{
        name :'deval',
        age : 22
    },{
        name :'shashank',
        age : 22
    },{
        name :'sanresh',
        age : 22
    },{
        name :'shravani',
        age : 22
    }
    ]

    showText = false;
    handleClick(){
        this.showText = ! this.showText;
    }

    connectedCallback() {
        //code
        console.log('this is connected callback');
    }

    renderedCallback(){
        //code
        console.log('this is rendered callback');
    }
}
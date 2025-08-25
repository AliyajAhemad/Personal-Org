import { LightningElement } from 'lwc';

export default class AllActiveSectionAccordian extends LightningElement {

    activeSections = [ 'A', 'B', 'C' ];

    expandAll() {

        this.activeSections = [ 'A', 'B', 'C' ];

    }

    collapseAll() {

        this.activeSections = [];

    }

}
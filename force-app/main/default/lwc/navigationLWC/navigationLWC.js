import { LightningElement } from 'lwc';

export default class NavigationLWC extends LightningElement {
    renderedCallback() {
        this.template.addEventListener('click', this.handleItemClick.bind(this));
        const infoSection = this.template.querySelector('.infoSection');
        if (infoSection) {
            infoSection.addEventListener('scroll', this.handleScroll.bind(this));
        }
    }
    handleItemClick(event) {
        const items = this.template.querySelectorAll('li');
        items.forEach(item => {
            item.classList.remove('active');
            const marker = item.querySelector('.timeline-marker');
            if (marker) {
                marker.classList.remove('active');
            }
        });
        const clickedItem = event.target.closest('li');
        clickedItem.classList.add('active');
        const activeMarker = clickedItem.querySelector('.timeline-marker');
        if (activeMarker) {
            activeMarker.classList.add('active');
        }

        // Get the index of the clicked item
        const index = Array.from(clickedItem.parentNode.children).indexOf(clickedItem);

        // Scroll the corresponding section into view
        const sections = this.template.querySelectorAll('.infoSection .section');
        sections[index].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    handleScroll() {
        const sections = this.template.querySelectorAll('.infoSection .section');
        const navItems = this.template.querySelectorAll('.sidenav ul li');

        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
                navItems.forEach(item => item.classList.remove('active'));
                navItems[index].classList.add('active');
            }
        });
    }

    // connectedCallback() {
    //     this.template.addEventListener('click', this.handleItemClick.bind(this));
    //     this.template.querySelector('.infoSection').addEventListener('scroll', this.handleScroll.bind(this));
    // }
}
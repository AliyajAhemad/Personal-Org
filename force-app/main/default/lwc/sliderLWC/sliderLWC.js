import { LightningElement } from 'lwc';
import eventImage from "@salesforce/resourceUrl/eventImage";
export default class SliderLWC extends LightningElement {
    imageURL;

    connectedCallback() {
        this.imageURL = eventImage;
    }

    previousCard() {
    console.log('left');
    const sliderContainer = this.template.querySelector('[data-id="sliderContainer"]');
    const cardWidth = sliderContainer.querySelector('.slds-card').offsetWidth;
    const scrollAmount = sliderContainer.scrollLeft;
    const targetScrollAmount = scrollAmount - cardWidth;
    this.smoothScroll(sliderContainer, scrollAmount, targetScrollAmount);
}

nextCard() {
    console.log('right');
    const sliderContainer = this.template.querySelector('[data-id="sliderContainer"]');
    const cardWidth = sliderContainer.querySelector('.slds-card').offsetWidth;
    const scrollAmount = sliderContainer.scrollLeft;
    const targetScrollAmount = scrollAmount + cardWidth;
    this.smoothScroll(sliderContainer, scrollAmount, targetScrollAmount);
}

smoothScroll(container, start, end) {
    const duration = 100; // Adjust duration as needed
    let startTime = null;

    const animateScroll = (timestamp) => {
        if (!startTime) {
            startTime = timestamp;
        }
        const progress = timestamp - startTime;
        const scrollAmount = this.easeInOutQuad(progress, start, end - start, duration);

        container.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });

        if (progress < duration) {
            requestAnimationFrame(animateScroll);
        }
    };

    requestAnimationFrame(animateScroll);
}


// Easing function for smooth scrolling
easeInOutQuad(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
}



}
export class ImageMock extends HTMLElement {
    constructor() {
        super();

        setTimeout(() => {
            if (this.onload) {
                this.onload(new Event('onload')); // simulate success
            }
        }, 100);
    }
}

import { Directive, ElementRef, Input, OnInit, OnDestroy, Renderer2 } from '@angular/core';

@Directive({
    selector: '[appScrollReveal]',
    standalone: true
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
    @Input() revealClass: string = 'revealed';
    @Input() delay: string = '0s';
    @Input() threshold: number = 0.2;

    private observer: IntersectionObserver | null = null;

    constructor(private el: ElementRef, private renderer: Renderer2) { }

    ngOnInit() {
        this.renderer.addClass(this.el.nativeElement, 'reveal-init');
        this.renderer.setStyle(this.el.nativeElement, 'transition-delay', this.delay);

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.renderer.addClass(this.el.nativeElement, this.revealClass);
                } else {
                    // Exit effect: remove class when mostly out of view
                    if (entry.intersectionRatio < 0.1) {
                        this.renderer.removeClass(this.el.nativeElement, this.revealClass);
                    }
                }
            });
        }, {
            threshold: [0, this.threshold]
        });

        this.observer.observe(this.el.nativeElement);
    }

    ngOnDestroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
    }
}

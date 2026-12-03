import { Directive, ElementRef, OnDestroy, inject, input } from '@angular/core';

/**
 * Directive to show tooltip on mouse over
 *
 * @howToUse
 * ```
 * <some-element [tooltip]=" 'tooltip.link' | translate">...</some-element>
 * ```
 */
@Directive({
    selector: '[tooltip]',
    host: {
        '(mouseenter)': 'onMouseEnter($event)',
        '(mouseleave)': 'onMouseLeave($event)'
    }
})
export class TooltipDirective implements OnDestroy {
    private el = inject(ElementRef);

    readonly tooltip = input(''); // The text for the tooltip to display
    readonly placement = input<string | undefined>('bottom');
    readonly delay = input<number | undefined>(100);

    timer: any = 0;
    private tooltipEl: HTMLElement | null = null;

    ngOnDestroy() {
        if (this.tooltipEl) {
            this.tooltipEl.remove();
        }
    }

    onMouseEnter(event: MouseEvent) {
        const elementWidth = Math.round(
            this.el.nativeElement.getBoundingClientRect().width
        );
        const leftPosition = Math.trunc(
            this.el.nativeElement.getBoundingClientRect().left
        );
        const windowWidth = window.innerWidth;

        this.timer = setTimeout(() => {
            let y = 0;
            let x = leftPosition + elementWidth / 2;

            if (leftPosition + elementWidth > windowWidth - 10) {
                x = leftPosition + 5;
            }

            y =
                this.el.nativeElement.getBoundingClientRect().top +
                this.el.nativeElement.offsetHeight +
                6;

            this.createTooltipPopup(x, y);
        }, this.delay());
    }

    onMouseLeave(event: MouseEvent) {
        clearTimeout(this.timer);
        if (this.tooltipEl) {
            this.tooltipEl.remove();
        }
    }

    private createTooltipPopup(x: number, y: number) {
        const popup = document.createElement('div');
        popup.innerHTML = this.tooltip();
        popup.setAttribute('class', 'tooltip-container bottom ');
        popup.style.top = y + 'px';
        popup.style.left = x + 'px';

        document.body.appendChild(popup);
        this.tooltipEl = popup;
    }
}

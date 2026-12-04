import { Directive, ElementRef, inject, output } from '@angular/core';

/**
 * Directive to handle click outside event
 *
 * @howToUse
 * ```
 * <some-element (clickOutside)="handleClickOutside()">...</some-element>
 * ```
 */
@Directive({
    selector: '[clickOutside]',
    host: {
        '(document:click)': 'onClick($event, $event.target)'
    }
})
export class ClickOutsideDirective {
    private elementRef = inject(ElementRef);

    readonly outsideClick = output<MouseEvent>({ alias: 'clickOutside' });
    nestedChilds: any[] = [];

    onClick(event: MouseEvent, target: EventTarget | null): void {
        event.stopPropagation();
        const childNodes = this.elementRef.nativeElement.childNodes;
        this.getAllChilds(childNodes);
        // const clickedInside = this.elementRef.nativeElement.contains(targetElement);
        if (this.nestedChilds.filter((item) => item === target).length === 0) {
            this.outsideClick.emit(event);
        }
    }

    getAllChilds(childNodes: any): void {
        childNodes.forEach((item: any) => {
            if (item.childNodes) {
                this.nestedChilds.push(item);
                this.getAllChilds(item.childNodes);
            }
        });
    }
}

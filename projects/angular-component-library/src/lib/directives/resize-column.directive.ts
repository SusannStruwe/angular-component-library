import { Directive, ElementRef, inject, output, input } from '@angular/core';

/**
 * Attribute Directive to resize column
 *
 * @howToUse
 * ```
 * <some-element
 * resizableColumn
 * >...</some-element>
 * ```
 */

@Directive({
    selector: '[resizableColumn]',
    host: {
        '(pointerdown)': 'onPointerDown($event)'
    }
})
export class ResizableColumnDirective {
    private el = inject(ElementRef);

    readonly columnKey = input.required<string>();
    readonly resizeStart = output<{
        column: string;
        startX: number;
    }>();

    resizing = false;

    onPointerDown(event: PointerEvent) {
        if (!(event.target as HTMLElement).classList.contains('resizer'))
            return;

        event.stopPropagation();
        event.preventDefault();

        this.resizing = true;
        this.resizeStart.emit({
            column: this.columnKey(),
            startX: event.clientX
        });
    }
}

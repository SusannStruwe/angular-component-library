import { Directive, OnInit, output, input } from '@angular/core';

/**
 * Directive checks if is last element
 *
 * @howToUse
 * ```
 * <some-element [isLast]="last" (lastDone)="function()">...</some-element>
 * ```
 */
@Directive({
    selector: '[isLast]'
})
export class IsLastDirective implements OnInit {
    readonly isLast = input(false);

    readonly lastDone = output<boolean>();

    ngOnInit() {
        if (this.isLast()) {
            this.lastDone.emit(true);
        }
    }
}

import {
    Component,
    ChangeDetectionStrategy,
    input,
    linkedSignal
} from '@angular/core';

/**
 * Component to create and show popover.
 *
 * @howToUse
 * ```
 * <popover-component
 *   [show]="showHelpPopover"
 *   [alignmentRight]="true">
 *   <p>Popover content goes here.</p>
 * </popover-component>
 *
 * Key inputs:
 * - `show` controls whether the popover is visible.
 * - `alignmentRight` switches the popover alignment.
 * - The content is projected into the popover body.
 * ```
 */
@Component({
    selector: 'popover-component',
    imports: [],
    templateUrl: './popover.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./popover.component.scss']
})
export class PopoverComponent {
    readonly alignmentRight = input(false);
    readonly show = input(false);
    readonly currentShow = linkedSignal(() => this.show());
    readonly maxWidth = input('450px');

    /**
     * Toggle show state
     */
    togglePopover(): void {
        this.currentShow.set(!this.currentShow());
    }
}

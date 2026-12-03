import { CommonModule } from '@angular/common';
import {
    Component,
    ChangeDetectionStrategy,
    input,
    computed
} from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

/**
 * Component to create and show circle button with icon.
 *
 * @howToUse
 * ```
 * <circle-btn-component
 *   [ariaLabel]="'Reload data'"
 *   [faIcon]="faCog"
 *   [backgroundColor]="'#486bff'"
 *   [isSpinning]="false"
 *   [isDisabled]="false"
 *   [isActive]="false"
 *   width="44px"
 *   [customClass]="'my-app-circle-btn'"
 * ></circle-btn-component>
 *
 * Key inputs:
 * - `faIcon` and `ariaLabel` define the button content and accessibility label.
 * - `backgroundColor` provides a quick color override.
 * - `isActive`, `isDisabled`, `isSpinning`, and `width` control state and layout.
 * - `customClass` can be used to pass additional project-specific classes.
 * ```
 */
@Component({
    selector: 'circle-btn-component',
    host: {
        '[class]': 'hostClassName()'
    },
    imports: [CommonModule, FontAwesomeModule],
    templateUrl: './circle-btn.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./circle-btn.component.scss']
})
export class CircleBtnComponent {
    readonly ariaLabel = input<string>('circle-btn');

    readonly faIcon = input<IconDefinition>();

    readonly isDisabled = input<boolean>();
    // example --> spin or not
    readonly isSpinning = input(false);
    // example --> active or not
    readonly isActive = input<boolean>();

    readonly backgroundColor = input<string>();

    /** Optional custom CSS classes for project-specific styling. */
    readonly customClass = input<string | undefined>('');
    /** @deprecated Use customClass instead. */
    readonly classStyle = input<string | undefined>('');

    // example --> 100% or not
    readonly width = input<string>();

    readonly customClassName = computed(() => {
        return this.customClass() ?? this.classStyle() ?? '';
    });

    readonly hostClassName = computed(() => {
        return this.customClassName();
    });
}

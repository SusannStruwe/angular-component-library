import { CommonModule } from '@angular/common';
import {
    Component,
    ChangeDetectionStrategy,
    input,
    computed,
    model
} from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { HoverStyle } from '../../model/hover-style.enum';

export const FILLED_BTN_APPEARANCES = [
    'default',
    'delete',
    'not-emphrazed',
    'navbar-btn'
] as const;
export type FilledBtnAppearance = (typeof FILLED_BTN_APPEARANCES)[number];

function isFilledBtnAppearance(
    value: string | undefined
): value is Exclude<FilledBtnAppearance, 'default'> {
    return (
        value === 'delete' ||
        value === 'not-emphrazed' ||
        value === 'navbar-btn'
    );
}

/**
 * Component to create a filled button.
 *
 * @howToUse
 * ```
 * <filled-btn-component
 *   type="submit"
 *   [ariaLabel]="'Save changes'"
 *   [label]="'Save'"
 *   [faIcon]="faCheck"
 *   [showIcon]="true"
 *   appearance="default"
 *   hoverStyle="simple"
 *   [isDisabled]="false"
 *   [isActive]="false"
 *   width="220px"
 *   [customClass]="'my-app-btn'">
 * </filled-btn-component>
 *
 * Key inputs:
 * - `appearance` controls the built-in visual variant.
 * - `hoverStyle` controls the interaction behavior.
 * - `customClass` can be used to pass additional project-specific classes.
 * - `isActive`, `isDisabled`, `isSpinning`, and `width` control state and layout.
 * ```
 */
@Component({
    selector: 'filled-btn-component',
    host: {
        '[class]': 'hostClassName()'
    },
    imports: [CommonModule, FontAwesomeModule],
    templateUrl: './filled-btn.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./filled-btn.component.scss']
})
export class FilledBtnComponent {
    readonly type = input<'button' | 'submit' | 'reset'>('button');
    readonly ariaLabel = input<string>('no-title');
    readonly label = input<string>();
    readonly faIcon = input<IconDefinition>();
    readonly showIcon = input(true);
    // example --> spin or not
    readonly isSpinning = input(false);
    readonly isDisabled = input<boolean | undefined>(false);
    // example --> active or not
    readonly isActive = input<boolean>();
    /** Built-in appearance variant of the component. */
    readonly appearance = input<FilledBtnAppearance>('default');
    /** Optional custom CSS classes for project-specific styling. */
    readonly customClass = input<string | undefined>('');
    /** @deprecated Use appearance or customClass instead. */
    readonly classStyle = input<string | undefined>('');
    // example --> filling or shining
    readonly hoverStyle = input(HoverStyle.SIMPLE);
    // example --> 100% or not
    readonly width = input<string>();

    readonly appearanceClass = computed(() => {
        const appearance = this.appearance();
        if (appearance !== 'default') {
            return appearance;
        }

        const classStyle = this.classStyle();
        return isFilledBtnAppearance(classStyle) ? classStyle : '';
    });

    readonly customClassName = computed(() => {
        const customClass = this.customClass();
        if (customClass) {
            return customClass;
        }

        const classStyle = this.classStyle();
        return classStyle && !isFilledBtnAppearance(classStyle)
            ? classStyle
            : '';
    });

    readonly hostClassName = computed(() => {
        return this.customClassName();
    });
}

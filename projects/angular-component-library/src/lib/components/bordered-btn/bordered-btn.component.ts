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

export const BORDERED_BTN_APPEARANCES = ['default', 'gray', 'delete'] as const;
export type BorderedBtnAppearance = (typeof BORDERED_BTN_APPEARANCES)[number];

function isBorderedBtnAppearance(
    value: string | undefined
): value is Exclude<BorderedBtnAppearance, 'default'> {
    return value === 'gray' || value === 'delete';
}

/**
 * Component to create a bordered button.
 *
 * @howToUse
 * ```
 * <bordered-btn-component
 *   type="button"
 *   [ariaLabel]="'Delete item'"
 *   [label]="'Delete item'"
 *   [faIcon]="faTrash"
 *   [showIcon]="true"
 *   appearance="delete"
 *   hoverStyle="simple"
 *   [isDisabled]="false"
 *   [isActive]="false"
 *   width="220px"
 *   [customClass]="'my-app-btn'">
 * </bordered-btn-component>
 *
 * Key inputs:
 * - `appearance` controls the built-in visual variant.
 * - `hoverStyle` controls the interaction behavior.
 * - `customClass` can be used to pass additional project-specific classes.
 * - `isActive`, `isDisabled`, and `width` control state and layout.
 * ```
 */
@Component({
    selector: 'bordered-btn-component',
    host: {
        '[class]': 'hostClassName()'
    },
    imports: [CommonModule, FontAwesomeModule],
    templateUrl: './bordered-btn.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./bordered-btn.component.scss']
})
export class BorderedBtnComponent {
    readonly type = input<'button' | 'submit' | 'reset'>('button');
    readonly ariaLabel = input<string>('no-title');
    readonly label = input<string>();
    readonly faIcon = input<IconDefinition>();
    readonly showIcon = input(true);
    readonly isDisabled = input<boolean | undefined>(false);
    /** Built-in appearance variant of the component. */
    readonly appearance = input<BorderedBtnAppearance>('default');
    /** Optional custom CSS classes for project-specific styling. */
    readonly customClass = input<string | undefined>('');
    /** @deprecated Use appearance or customClass instead. */
    readonly classStyle = input<string | undefined>('');
    // example --> filling or shining
    readonly hoverStyle = input(HoverStyle.SIMPLE);
    // example --> spin or not
    readonly isSpinning = input(false);
    // example --> active or not
    readonly isActive = input<boolean>();
    // example --> 100% or not
    readonly width = input<string>();

    readonly appearanceClass = computed(() => {
        const appearance = this.appearance();
        if (appearance !== 'default') {
            return appearance;
        }

        const classStyle = this.classStyle();
        return isBorderedBtnAppearance(classStyle) ? classStyle : '';
    });

    readonly customClassName = computed(() => {
        const customClass = this.customClass();
        if (customClass) {
            return customClass;
        }

        const classStyle = this.classStyle();
        return classStyle && !isBorderedBtnAppearance(classStyle)
            ? classStyle
            : '';
    });

    readonly hostClassName = computed(() => {
        return this.customClassName();
    });
}

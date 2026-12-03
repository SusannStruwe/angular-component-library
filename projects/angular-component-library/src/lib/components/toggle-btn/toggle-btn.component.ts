import {
    Component,
    ChangeDetectionStrategy,
    input,
    model,
    computed
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

export const TOGGLE_BTN_HEIGHTS = [20, 25, 30] as const;
export type ToggleBtnHeightValue = (typeof TOGGLE_BTN_HEIGHTS)[number];
export type ToggleBtnHeight = ToggleBtnHeightValue | number | `${number}`;

const DEFAULT_TOGGLE_BTN_HEIGHT: ToggleBtnHeightValue = 30;

/**
 * Component to create toggle buttons.
 *
 * @howToUse
 * ```
 * <toggle-btn-component
 *   [label]="'Notifications'"
 *   [(checked)]="notificationsEnabled"
 *   [toggleHeight]="25"
 *   [isDisabled]="false"
 *   [customClass]="'my-toggle'">
 * </toggle-btn-component>
 *
 * Key inputs:
 * - `checked` enables two-way binding for the current toggle state.
 * - `toggleHeight` controls the size preset.
 * - `isDisabled` controls whether the user can change the state.
 * - `customClass` can be used to pass additional project-specific classes and CSS variable overrides such as `--toggle-thumb-bg`.
 * ```
 */
@Component({
    selector: 'toggle-btn-component',
    host: {
        '[class]': 'hostClassName()'
    },
    imports: [CommonModule, FormsModule],
    templateUrl: './toggle-btn.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./toggle-btn.component.scss']
})
export class ToggleBtnComponent {
    readonly label = input<string>();
    readonly checked = model(true);

    readonly isDisabled = input(false);
    /** Optional custom CSS classes for project-specific styling. */
    readonly customClass = input<string>();
    /** @deprecated Use customClass instead. */
    readonly classStyle = input<string>();

    readonly toggleHeight = input(DEFAULT_TOGGLE_BTN_HEIGHT, {
        transform: (
            value: ToggleBtnHeight | null | undefined
        ): ToggleBtnHeightValue => {
            const height = Number(value) as ToggleBtnHeightValue;
            return TOGGLE_BTN_HEIGHTS.includes(height)
                ? height
                : DEFAULT_TOGGLE_BTN_HEIGHT;
        }
    });

    readonly sizeClass = computed(() => {
        return `size-${this.toggleHeight()}`;
    });

    readonly customClassName = computed(() => {
        return this.customClass() ?? this.classStyle() ?? '';
    });

    readonly hostClassName = computed(() => {
        return this.customClassName();
    });
}

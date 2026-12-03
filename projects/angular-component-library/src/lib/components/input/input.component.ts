import { CommonModule } from '@angular/common';
import {
    Component,
    ChangeDetectionStrategy,
    input,
    model,
    computed
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/free-solid-svg-icons';

/**
 * Component to add input
 *
 * @howToUse
 * ```
 * <input-component
 *   [(input)]="username"
 *   [placeholderText]="'Username'"
 *   type="text"
 *   width="280px"
 *   [icon]="faUser"
 *   [customClass]="'full-width my-app-input'">
 * </input-component>
 *
 * Key inputs:
 * - `input` enables two-way binding for the current value.
 * - `placeholderText`, `type`, `width`, and `icon` configure the input behavior and layout.
 * - `customClass` can be used to pass additional project-specific classes.
 * ```
 */
@Component({
    selector: 'input-component',
    host: {
        '[class]': 'hostClassName()'
    },
    imports: [CommonModule, FontAwesomeModule, FormsModule],
    templateUrl: './input.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./input.component.scss']
})
export class InputComponent {
    readonly input = model<string | number>('');

    /** Optional custom CSS classes for project-specific styling. */
    readonly customClass = input<string>();
    /** @deprecated Use customClass instead. */
    readonly classStyles = input<string>();
    readonly placeholderText = input<string | undefined>('');
    readonly type = input('text');
    readonly width = input('160px');
    readonly icon = input<IconDefinition>();

    randomId: string = Math.floor(Math.random() * 16777215).toString(16);

    readonly customClassName = computed(() => {
        return this.customClass() ?? this.classStyles() ?? '';
    });

    readonly hostClassName = computed(() => {
        return this.customClassName();
    });
}

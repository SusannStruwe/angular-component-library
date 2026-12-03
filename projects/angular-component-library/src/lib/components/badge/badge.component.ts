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
 * Component to create a badge.
 *
 * @howToUse
 * ```
 * <badge-component
 *   [label]="'Success'"
 *   [borderRadius]="12"
 *   [preIcon]="faInfoCircle"
 *   [postIcon]="faCheck"
 *   [isDisabled]="false"
 *   [customClass]="'success my-app-badge'">
 * </badge-component>
 *
 * Key inputs:
 * - `label` defines the badge text or number.
 * - `preIcon` and `postIcon` add icons before or after the label.
 * - `borderRadius` and `isDisabled` control the visual state.
 * - `customClass` can be used to pass additional project-specific classes.
 * ```
 */
@Component({
    selector: 'badge-component',
    host: {
        '[class]': 'hostClassName()'
    },
    imports: [CommonModule, FontAwesomeModule],
    templateUrl: './badge.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./badge.component.scss']
})
export class BadgeComponent {
    readonly label = input<string | number>('');
    readonly borderRadius = input<number>(0);
    /** Optional custom CSS classes for project-specific styling. */
    readonly customClass = input<string>();
    /** @deprecated Use customClass instead. */
    readonly classStyle = input<string>();
    readonly isDisabled = input<boolean | undefined>(false);
    readonly postIcon = input<IconDefinition>();
    readonly preIcon = input<IconDefinition>();

    readonly customClassName = computed(() => {
        return this.customClass() ?? this.classStyle() ?? '';
    });

    readonly hostClassName = computed(() => {
        return this.customClassName();
    });
}

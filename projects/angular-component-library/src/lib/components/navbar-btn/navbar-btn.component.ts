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
 * Component to create a navbar button.
 *
 * @howToUse
 * ```
 * <navbar-btn-component
 *   [label]="'Settings'"
 *   [faIcon]="faCog"
 *   [active]="true"
 *   [disabled]="false"
 *   [customClass]="'my-app-navbar-btn'">
 * </navbar-btn-component>
 *
 * Key inputs:
 * - `label` and `faIcon` define the button content.
 * - `active` and `disabled` control the visual state.
 * - `customClass` can be used to pass additional project-specific classes.
 * ```
 */
@Component({
    selector: 'navbar-btn-component',
    host: {
        '[class]': 'hostClassName()'
    },
    imports: [CommonModule, FontAwesomeModule],
    templateUrl: './navbar-btn.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./navbar-btn.component.scss']
})
export class NavbarBtnComponent {
    readonly label = input<string>();

    readonly faIcon = input<IconDefinition>();

    readonly disabled = input<boolean | undefined>(false);
    /** Optional custom CSS classes for project-specific styling. */
    readonly customClass = input<string | undefined>('');
    /** @deprecated Use customClass instead. */
    readonly classStyle = input<string | undefined>('');

    // example --> active or not
    readonly active = input<boolean>();

    readonly customClassName = computed(() => {
        return this.customClass() ?? this.classStyle() ?? '';
    });

    readonly hostClassName = computed(() => {
        return this.customClassName();
    });
}

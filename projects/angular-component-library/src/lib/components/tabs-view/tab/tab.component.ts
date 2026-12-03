import {
    Component,
    ChangeDetectionStrategy,
    input,
    linkedSignal,
    computed,
    model
} from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { TabViewType } from '../../../model/tab-view-type.enum';
import { CommonModule } from '@angular/common';

/**
 * Component to create tab in tab view.
 *
 * @howToUse
 * ```
 *  <tab-component
 *     tabTitle="production"
 *     [tabIcon]="faBoxArchive"
 *     [active]="true"
 *     tooltip="Production environment"
 *     [customClass]="'my-app-tab'">
 *  </tab-component>
 *
 * Key inputs:
 * - `tabTitle` defines the built-in tab type.
 * - `tabIcon` and `tooltip` add extra context for the tab.
 * - `active` controls the selected visual state.
 * - `customClass` can be used to pass additional project-specific classes.
 * ```
 */
@Component({
    selector: 'tab-component',
    host: {
        '[class]': 'hostClassName()'
    },
    imports: [CommonModule, FontAwesomeModule],
    templateUrl: './tab.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./tab.component.scss']
})
export class TabComponent {
    readonly tabTitle = input<TabViewType>(TabViewType.PRODUCTION);
    readonly tabIcon = input<IconDefinition>();
    readonly active = input(false);
    readonly currentActive = linkedSignal(() => this.active());
    readonly tooltip = input('');
    /** Optional custom CSS classes for project-specific styling. */
    readonly customClass = input<string>('');
    /** @deprecated Use customClass instead. */
    readonly classStyle = input<string>('');

    readonly customClassName = computed(() => {
        return this.customClass() || this.classStyle();
    });

    readonly hostClassName = computed(() => {
        return this.customClassName();
    });
}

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
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { Icons } from '../../model/icons';

/**
 * Component to search
 *
 * @howToUse
 * ```
 * <search-input-component
 *   [(filter)]="filter"
 *   [placeholderText]="'Search...'"
 *   (filterChange)="onFilterChanged($event)"
 *   [customClass]="'full-width my-app-search'">
 * </search-input-component>
 *
 * Key inputs:
 * - `filter` enables two-way binding for the current search value.
 * - `placeholderText` customizes the input prompt.
 * - `customClass` can be used to pass additional project-specific classes.
 * ```
 */
@Component({
    selector: 'search-input-component',
    host: {
        '[class]': 'hostClassName()'
    },
    imports: [CommonModule, FontAwesomeModule, FormsModule],
    templateUrl: './search-input.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./search-input.component.scss']
})
export class SearchInputComponent {
    readonly filter = model('');

    /** Optional custom CSS classes for project-specific styling. */
    readonly customClass = input<string>();
    /** @deprecated Use customClass instead. */
    readonly classStyles = input<string>();
    readonly placeholderText = input<string | undefined>('');

    faMagnifyingGlass: IconDefinition = Icons.faMagnifyingGlass;
    faCloseCircle: IconDefinition = Icons.faCircleXmark;

    randomId: string = Math.floor(Math.random() * 16777215).toString(16);

    readonly customClassName = computed(() => {
        return this.customClass() ?? this.classStyles() ?? '';
    });

    readonly hostClassName = computed(() => {
        return this.customClassName();
    });

    /**
     * Clear filter
     */
    clearFilter(event: Event): void {
        event.stopPropagation();
        this.filter.set('');
    }
}

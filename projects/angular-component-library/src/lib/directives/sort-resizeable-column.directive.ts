import {
    AfterViewChecked,
    ContentChild,
    Directive,
    output,
    input,
    linkedSignal,
    model
} from '@angular/core';
import { IconDefinition } from '@fortawesome/angular-fontawesome';
import {
    faSort,
    faSortDown,
    faSortUp
} from '@fortawesome/free-solid-svg-icons';
import { SortDirection } from '../model/sort-column-event.model';

const rotate: { [key: string]: SortDirection } = {
    asc: 'desc',
    desc: '',
    '': 'asc'
};

/**
 * Attribute Directive to sorts resizeable column
 *
 * @howToUse
 * ```
 * <some-element
 * sortResizeableColumn
 * (sort)="sortColumn($event)" >...</some-element>
 * ```
 */
@Directive({
    selector: '[sortResizeableColumn]',
    host: {
        '(click)': 'click()'
    },
    exportAs: 'sortResizeableColumn'
})
export class SortResizeableColumnDirective implements AfterViewChecked {
    readonly sortDirection = input<SortDirection>('');
    readonly currentSortDirection = linkedSignal(() => this.sortDirection());

    readonly sort = output<SortDirection>();

    public directiveIcon: IconDefinition = faSort;

    ngAfterViewChecked(): void {
        this.setSortDirection();
    }

    public click() {
        this.currentSortDirection.set(rotate[this.currentSortDirection()]);
        this.setSortDirection();
        this.sort.emit(this.currentSortDirection());
    }

    setSortDirection(): void {
        switch (this.currentSortDirection()) {
            case 'asc':
                this.directiveIcon = faSortUp;
                break;
            case 'desc':
                this.directiveIcon = faSortDown;
                break;
            default:
                this.directiveIcon = faSort;
        }
    }
}

import {
    Directive,
    DestroyRef,
    OnInit,
    ViewContainerRef,
    inject,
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
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
    SortColumnEvent,
    SortDirection
} from '../model/sort-column-event.model';
import { SortService } from '../services/sort.service';
import { ColumnHeaderItem } from '../model/column-header-item.model';

const rotate: { [key: string]: SortDirection } = {
    asc: 'desc',
    desc: '',
    '': 'asc'
};

/**
 * Attribute Directive to sorts column
 *
 * @howToUse
 * ```
 * <some-element
 * sortColumn
 * [sortable]="item"
 * (sort)="sortColumn($event)" >...</some-element>
 * ```
 */
@Directive({
    selector: '[sortColumn]',
    host: {
        '(click)': 'click()'
    },
    exportAs: 'sortColumn'
})
export class SortColumnDirective implements OnInit {
    private sortService = inject(SortService);
    private readonly destroyRef = inject(DestroyRef);

    readonly sortable = input<ColumnHeaderItem>();
    readonly sortDirection = input<SortDirection>('');
    readonly currentSortDirection = linkedSignal(() => this.sortDirection());

    readonly sort = output<SortColumnEvent>();

    public directiveIcon: IconDefinition = faSort;

    ngOnInit(): void {
        this.sortService.columnSorted$
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((event) => {
                if (this.sortable()?.title !== event.column.title) {
                    this.currentSortDirection.set('');
                    this.updateIcon();
                }
            });
        this.updateIcon();
    }

    public click() {
        this.currentSortDirection.set(rotate[this.currentSortDirection()]);

        this.updateIcon();

        const sortable = this.sortable();
        if (sortable) {
            const sortDirection = this.currentSortDirection();
            this.sort.emit(new SortColumnEvent(sortable, sortDirection));
            this.sortService.columnSorted(
                new SortColumnEvent(sortable, sortDirection)
            );
        }
    }

    private updateIcon() {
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

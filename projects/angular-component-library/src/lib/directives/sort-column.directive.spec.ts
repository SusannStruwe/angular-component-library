import { Component, inject, model } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { SortColumnDirective } from './sort-column.directive';
import { SortService } from '../services/sort.service';
import {
    ColumnHeaderItem,
    ColumnType
} from '../model/column-header-item.model';
import { SortColumnEvent } from '../model/sort-column-event.model';

@Component({
    selector: 'sort-column-test-host',
    imports: [SortColumnDirective],
    template: '<button sortColumn [sortable]="column">Sort</button>'
})
class SortColumnTestHost {
    column = new ColumnHeaderItem('First', 'first', ColumnType.STRING, false);
}

describe('SortColumnDirective host listener and cleanup', () => {
    it('handles host clicks and stops reacting to sort events after destruction', () => {
        const fixture = TestBed.createComponent(SortColumnTestHost);
        fixture.detectChanges();
        const button = fixture.debugElement.query(
            By.directive(SortColumnDirective)
        );
        const directive = button.injector.get(SortColumnDirective);
        const service = TestBed.inject(SortService);
        const other = new ColumnHeaderItem(
            'Other',
            'other',
            ColumnType.STRING,
            false
        );

        button.nativeElement.click();
        expect(directive.currentSortDirection()).toBe('asc');
        service.columnSorted(new SortColumnEvent(other, 'asc'));
        expect(directive.currentSortDirection()).toBe('');

        button.nativeElement.click();
        expect(directive.currentSortDirection()).toBe('asc');
        fixture.destroy();
        service.columnSorted(new SortColumnEvent(other, 'asc'));
        expect(directive.currentSortDirection()).toBe('asc');
    });
});

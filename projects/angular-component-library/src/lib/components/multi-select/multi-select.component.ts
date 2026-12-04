import { CommonModule } from '@angular/common';
import {
    ChangeDetectorRef,
    Component,
    ElementRef,
    OnChanges,
    inject,
    output,
    input,
    linkedSignal,
    viewChild,
    computed,
    ChangeDetectionStrategy
} from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { SearchInputComponent } from '../search-input/search-input.component';
import { ClickOutsideDirective } from '../../directives/click-outside.directive';
import { FormsModule } from '@angular/forms';

/**
 * Component to create and show  select
 *
 * @howToUse
 * ```
 * <multi-select-component
 *   [items]="statusOptions"
 *   [label]="'Select statuses'"
 *   [faIcon]="faChevronDown"
 *   [withFilter]="true"
 *   filterPlaceholder="Filter statuses"
 *   [backgroundColor]="'#ffffff'"
 *   [noPadding]="false"
 *   (itemsSelected)="onStatusesSelected($event)"
 * ></multi-select-component>
 *
 * Key inputs:
 * - `items` defines the available selectable values.
 * - `withFilter` and `filterPlaceholder` control search behavior.
 * - `backgroundColor` and `noPadding` adjust the visual layout.
 * - `itemsSelected` emits the currently selected values.
 * ```
 */
@Component({
    selector: 'multi-select-component',
    imports: [
        CommonModule,
        FontAwesomeModule,
        FormsModule,
        ClickOutsideDirective,
        SearchInputComponent
    ],
    templateUrl: './multi-select.component.html',
    styleUrls: ['./multi-select.component.scss'],
    // TODO: Review mutable arrays and manual detectChanges calls under OnPush.
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MultiSelectComponent implements OnChanges {
    private changedDetectorRef = inject(ChangeDetectorRef);

    readonly items = input<string[]>([]);
    readonly currentItems = linkedSignal(() => this.items());
    readonly label = input('');
    readonly faIcon = input<IconDefinition>();
    readonly withFilter = input<boolean>();
    readonly filterPlaceholder = input<string>();
    readonly backgroundColor = input<string>();
    readonly noPadding = input<boolean | undefined>(false);

    readonly itemsSelected = output<string[]>();

    readonly filterInput = viewChild<ElementRef<HTMLDivElement>>('filterInput');
    readonly btn = viewChild<ElementRef<HTMLDivElement>>('btn');
    readonly menu = viewChild<ElementRef<HTMLDivElement>>('menu');

    itemsBefore: string[] = [];
    selectedItems: string[] = [];
    filter = '';
    show = false;

    randomId: string = Math.floor(Math.random() * 16777215).toString(16);

    readonly hasCustomBackground = computed(() => {
        return !!this.backgroundColor();
    });

    ngOnChanges() {
        this.selectedItems = [];
        this.itemsBefore = JSON.parse(JSON.stringify(this.currentItems()));
    }

    /**
     * Toggle show state of menu
     */
    toggleFilter(): void {
        this.show = !this.show;
    }

    /**
     * Updates alignment of menu to left or right according to the available space
     * @returns
     */
    alignmentLeft(): boolean {
        const boundingMenu = this.menu()?.nativeElement.getBoundingClientRect();
        const boundingBtn = this.btn()?.nativeElement.getBoundingClientRect();

        if (boundingBtn && boundingMenu) {
            const right = document.body.scrollWidth - boundingBtn.right;
            //as long as there is enough space on the right, align it to the left
            return right > boundingMenu.width;
        } else {
            return false;
        }
    }

    /**
     * Handles click outside of menu to close menu
     */
    handleClickOutside(): void {
        if (this.show) {
            this.show = !this.show;
        }
    }

    /**
     * Removes selected element
     * @param item
     */
    removeElement(item: string): void {
        this.selectedItems = this.selectedItems.filter((el) => el !== item);
        this.currentItems().push(item);
        this.currentItems.set(this.getSortedList(this.currentItems()));
        this.changedDetectorRef.detectChanges();
        this.itemsSelected.emit(this.selectedItems);
    }

    /**
     * Select element
     * @param item
     */
    selectElement(item: string): void {
        this.selectedItems.push(item);
        this.currentItems.set(this.currentItems().filter((el) => el !== item));
        this.currentItems.set(this.getSortedList(this.currentItems()));
        this.changedDetectorRef.detectChanges();
        this.itemsSelected.emit(this.selectedItems);
    }

    /**
     * Compares elements in menu alphabetically by text param
     * @param list
     * @returns
     */
    getSortedList(list: string[]): string[] {
        list = list.sort((a, b) => a.localeCompare(b));
        return list;
    }

    /**
     * Checks if item is in filtered array
     * @param item
     * @returns
     */
    isInFilterArray(item: string): boolean {
        return this.selectedItems.some((el: string) => el === item);
    }

    /**
     * Filters list
     */
    filterAndSort(): void {
        this.currentItems.set(
            this.itemsBefore.filter(
                (item: string) =>
                    !this.filter ||
                    item.toLowerCase().includes(this.filter.toLowerCase())
            )
        );
        this.currentItems.set(
            this.currentItems().filter((el) => !this.isInFilterArray(el))
        );
    }
}

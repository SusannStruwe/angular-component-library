import { CommonModule } from '@angular/common';
import {
    Component,
    ElementRef,
    OnChanges,
    OnInit,
    output,
    input,
    linkedSignal,
    viewChild,
    model,
    computed,
    ChangeDetectionStrategy
} from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { ClickOutsideDirective } from '../../directives/click-outside.directive';
import { SelectItem } from '../../model/select-item.model';
import { cloneDeep } from 'lodash';
import { SearchInputComponent } from '../search-input/search-input.component';
import { FormsModule } from '@angular/forms';
import { Icons } from '../../model/icons';
import { SelectAppearance } from '../../model/select-appearance.type';

/**
 * Component to create and show  select
 *
 * @howToUse
 * ```
 * <select-component
 *   [items]="planOptions"
 *   [selectedItem]="selectedPlan"
 *   label="Plan"
 *   [faIcon]="faChevronDown"
 *   [faIconBefore]="faLayerGroup"
 *   [withFilter]="true"
 *   filterPlaceholder="Filter plans"
 *   appearance="light-gray"
 *   [withBlankOption]="true"
 *   [withDeselect]="false"
 *   [show]="isPlanSelectOpen"
 *   width="320px"
 *   menuHeight="240px"
 *   (showChange)="isPlanSelectOpen = $event"
 *   (itemSelected)="onPlanSelected($event)">
 * </select-component>
 *
 * Key inputs:
 * - `items` and `selectedItem` define the available options and current value.
 * - `appearance` controls the built-in visual variant.
 * - `withFilter`, `filterPlaceholder`, `withBlankOption`, and `withDeselect` control selection behavior.
 * - `width`, `menuHeight`, and `show` control layout and open state.
 * ```
 */
@Component({
    selector: 'select-component',
    imports: [
        CommonModule,
        FontAwesomeModule,
        FormsModule,
        ClickOutsideDirective,
        SearchInputComponent
    ],
    templateUrl: './select.component.html',
    styleUrls: ['./select.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SelectComponent implements OnInit, OnChanges {
    readonly items = input<SelectItem[]>([]);
    readonly currentItems = linkedSignal(() => this.items());
    readonly selectedItem = input<SelectItem>();
    readonly currentSelectedItem = linkedSignal(() => this.selectedItem());
    readonly label = input('');
    readonly faIcon = input<IconDefinition>(Icons.faChevronDown);
    readonly faIconBefore = input<IconDefinition>();
    readonly withFilter = input<boolean>();
    readonly filterPlaceholder = input<string>();
    /** Built-in appearance variant of the component. */
    readonly appearance = input<SelectAppearance>();
    /** @deprecated Use appearance instead. */
    readonly classStyle = input<SelectAppearance>();
    readonly withBlankOption = input(false);
    readonly withDeselect = input(true);
    readonly show = model<boolean | undefined>(false);

    readonly width = input<string>();
    readonly menuHeight = input('500px');

    readonly itemSelected = output<SelectItem>();

    readonly filterInput = viewChild<ElementRef<HTMLDivElement>>('filterInput');
    readonly btn = viewChild<ElementRef<HTMLDivElement>>('btn');
    readonly menu = viewChild<ElementRef<HTMLDivElement>>('menu');

    itemsBefore: SelectItem[] = [];
    filter = '';

    readonly appearanceClass = computed(() => {
        return this.appearance() ?? this.classStyle();
    });

    ngOnInit(): void {
        this.itemsBefore = cloneDeep(this.currentItems());

        const items = this.currentItems();
        if (items.length === 1) {
            this.currentSelectedItem.set(items[0]);
            this.itemSelected.emit(items[0]);
        }
    }

    ngOnChanges() {
        this.itemsBefore = cloneDeep(this.currentItems());
    }

    /**
     * Toggle show state of menu
     */
    toggleMenu(): void {
        this.show.set(!this.show());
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
            //as long as there is enough space on the right, align it to the right
            return right > boundingMenu.width;
        } else {
            return false;
        }
    }

    /**
     * Handles click outside of menu to close menu
     */
    handleClickOutside(): void {
        const show = this.show();
        if (show) {
            this.show.set(!show);
        }
    }

    /**
     * Select element in menu
     * @param item
     */
    selectElement(item: SelectItem, event?: Event): void {
        if (event) {
            event.stopPropagation();
        }

        const selectedItem = this.currentSelectedItem();
        if (selectedItem) {
            if (
                selectedItem.text === item.text &&
                selectedItem.timestamp === item.timestamp &&
                this.withDeselect()
            ) {
                this.currentSelectedItem.set(new SelectItem(''));
            } else {
                this.currentSelectedItem.set(item);
            }

            this.itemSelected.emit(this.currentSelectedItem()!);

            const show = this.show();
            if (show) {
                this.show.set(!show);
            }
        }
    }

    /**
     * Set blank select item text
     * @param item
     */
    selectEmptyElement(): void {
        const selectedItem = this.currentSelectedItem();
        if (selectedItem) {
            selectedItem.text = '';
            this.itemSelected.emit(selectedItem);

            const show = this.show();
            if (show) {
                this.show.set(!show);
            }
        }
    }

    /**
     * Compares elements in menu alphabetically by text param
     * @param list
     * @returns
     */
    getSortedFilterList(list: string[]): string[] {
        list = list.sort((a, b) => a.localeCompare(b));
        return list;
    }

    /**
     * Filters list
     */
    filterAndSort(): void {
        this.currentItems.set(
            this.itemsBefore.filter(
                (item: SelectItem) =>
                    !this.filter ||
                    item.text.toLowerCase().includes(this.filter.toLowerCase())
            )
        );
    }
}

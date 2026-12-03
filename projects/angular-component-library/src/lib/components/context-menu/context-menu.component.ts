import { CommonModule } from '@angular/common';
import {
    Component,
    ElementRef,
    output,
    input,
    viewChild,
    computed,
    ChangeDetectionStrategy,
    model
} from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { ContextMenuItem } from '../../model/context-menu-item.model';
import { ClickOutsideDirective } from '../../directives/click-outside.directive';

/**
 * Component to create and show  select
 *
 * @howToUse
 * ```
 * <context-menu-component
 *   [items]="menuItems"
 *   [ariaLabel]="'Open actions'"
 *   [label]="'Actions'"
 *   [faIcon]="faEllipsisVertical"
 *   [minWidth]="220"
 *   [customClass]="'my-app-menu'"
 *   (itemSelected)="onSelectAction($event)">
 * </context-menu-component>
 *
 * Key inputs:
 * - `items` defines the available context menu actions.
 * - `label` and `faIcon` define the menu trigger content.
 * - `minWidth` controls the minimum dropdown width.
 * - `customClass` can be used to pass additional project-specific classes.
 * ```
 */
@Component({
    selector: 'context-menu-component',
    host: {
        '[class]': 'hostClassName()'
    },
    imports: [CommonModule, FontAwesomeModule, ClickOutsideDirective],
    templateUrl: './context-menu.component.html',
    styleUrls: ['./context-menu.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContextMenuComponent {
    readonly items = input<ContextMenuItem[]>([]);
    readonly label = input('');
    readonly ariaLabel = input<string>('');
    readonly faIcon = input<IconDefinition>();
    /** Optional custom CSS classes for project-specific styling. */
    readonly customClass = input<string>();
    /** @deprecated Use customClass instead. */
    readonly classStyle = input<string>();
    readonly minWidth = input<number | undefined>(0);

    readonly itemSelected = output<ContextMenuItem>();

    readonly btn = viewChild<ElementRef<HTMLDivElement>>('btn');
    readonly menu = viewChild<ElementRef<HTMLDivElement>>('menu');

    show = false;

    readonly customClassName = computed(() => {
        return this.customClass() ?? this.classStyle() ?? '';
    });

    readonly hostClassName = computed(() => {
        return this.customClassName();
    });

    /**
     * Toggle show state of menu
     */
    toggleMenu(): void {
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
        if (this.show) {
            this.show = !this.show;
        }
    }

    /**
     * Select element in menu
     * @param item
     */
    selectElement(item: ContextMenuItem): void {
        this.itemSelected.emit(item);
        this.show = false;
    }
}

import { CommonModule } from '@angular/common';
import {
    ChangeDetectorRef,
    Component,
    ElementRef,
    OnInit,
    inject,
    viewChild,
    model,
    ChangeDetectionStrategy
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ClickOutsideDirective } from '../../directives/click-outside.directive';

/**
 * Component to create and show custom select with own button content and menu content
 *
 * @howToUse
 * ```
 * <custom-select-component
 *   [(show)]="showActionsMenu">
 *   <div header>
 *     <borderless-btn-component
 *       [label]="'Actions'"
 *       [faIcon]="faEllipsisVertical">
 *     </borderless-btn-component>
 *   </div>
 *   <div body>
 *     <p>Put your content inside</p>
 *   </div>
 * </custom-select-component>
 *
 * Key inputs:
 * - `show` enables two-way binding for the open state.
 * - The trigger is projected through the `header` slot.
 * - The menu content is projected through the `body` slot.
 * ```
 */
@Component({
    selector: 'custom-select-component',
    imports: [
        CommonModule,
        FontAwesomeModule,
        FormsModule,
        ClickOutsideDirective
    ],
    templateUrl: './custom-select.component.html',
    styleUrls: ['./custom-select.component.scss'],
    // TODO: Verify whether the manual initialization detectChanges call is still required.
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CustomSelectComponent implements OnInit {
    private changeDetector = inject(ChangeDetectorRef);

    readonly show = model<boolean | undefined>(false);

    readonly btn = viewChild<ElementRef<HTMLDivElement>>('btn');
    readonly menu = viewChild<ElementRef<HTMLDivElement>>('menu');

    ngOnInit(): void {
        this.changeDetector.detectChanges();
    }

    toggleFilter(): void {
        this.show.set(!this.show());
    }

    getBtnHeight(): number {
        const boundingBtn = this.btn()?.nativeElement.getBoundingClientRect();
        if (boundingBtn) {
            return boundingBtn.height;
        } else {
            return 0;
        }
    }

    aligmentLeft(): boolean {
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

    handleClickOutside(): void {
        const show = this.show();
        if (show) {
            this.show.set(!show);
        }
    }
}

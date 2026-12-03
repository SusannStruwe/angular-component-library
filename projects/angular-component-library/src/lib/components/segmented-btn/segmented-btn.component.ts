import {
    Component,
    ChangeDetectionStrategy,
    output,
    input,
    model,
    computed
} from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslateModule } from '@ngx-translate/core';

import { SegmentedBtnItem } from '../../model/segmented-btn.model';
import { Icons } from '../../model/icons';

export const btnArray = [
    new SegmentedBtnItem('btn.day', '1', true, false, Icons.faInfoCircle),
    new SegmentedBtnItem('btn.week', '2', false, false, Icons.faInfoCircle),
    new SegmentedBtnItem('btn.month', '3', false, false, Icons.faInfoCircle)
];
export const activeBtn: SegmentedBtnItem = btnArray[1];

/**
 * Component to create segmented buttons.
 * Note -> :not(p) is only a pseudo-selector with no effect,
 * it is used to  handle Component ID generation collision errors
 *
 * @howToUse
 * ```
 * <segmented-btn-component
 *    [btnArray]="timeRangeButtons"
 *    [(activeBtn)]="activeTimeSpanBtn"
 *    [customClass]="'my-app-segmented-btn'"
 *    (btnSelected)="timeSpanBtnClicked($event)">
 *  </segmented-btn-component>
 *
 * Key inputs:
 * - `btnArray` defines the available segmented button items.
 * - `activeBtn` enables two-way binding for the current selection.
 * - `btnSelected` emits the selected item on click.
 * - `customClass` can be used to pass additional project-specific classes.
 * ```
 */
@Component({
    selector: 'segmented-btn-component',
    host: {
        '[class]': 'hostClassName()'
    },
    imports: [FontAwesomeModule, TranslateModule],
    templateUrl: './segmented-btn.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./segmented-btn.component.scss']
})
export class SegmentedBtnComponent {
    /** Optional custom CSS classes for project-specific styling. */
    readonly customClass = input<string>('');
    /** @deprecated Use customClass instead. */
    readonly classStyle = input<string>('');
    // example ->   buttons = [{text:"left", value: "", isDisabled: false, icon: faXing}]
    readonly btnArray = input<SegmentedBtnItem[]>([]);
    // example ->   left
    readonly activeBtn = model<SegmentedBtnItem>();

    readonly btnSelected = output<SegmentedBtnItem>();

    readonly customClassName = computed(() => {
        return this.customClass() || this.classStyle();
    });

    readonly hostClassName = computed(() => {
        return this.customClassName();
    });

    btnClick(event: Event, item: SegmentedBtnItem): void {
        event.stopPropagation();

        this.activeBtn.set(item);

        this.btnSelected.emit(item);
    }
}

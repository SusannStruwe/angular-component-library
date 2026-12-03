import { CommonModule } from '@angular/common';
import {
    Component,
    ElementRef,
    OnInit,
    inject,
    ChangeDetectionStrategy,
    output,
    input,
    linkedSignal,
    viewChild,
    model
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { Platform, PlatformModule } from '@angular/cdk/platform';
import { TranslateModule } from '@ngx-translate/core';
import { EditMode } from '../../model/edit-mode.enum';
import { Icons } from '../../model/icons';

/**
 * Component to select date time
 *
 * Note: The format is "yyyy-MM-ddThh:mm" followed by optional ":ss" or ":ss.SSS".
 *
 * @howToUse
 * ```
 * <date-time-picker-component
 *   [date]="selectedDateTime"
 *   [withInput]="true"
 *   [mode]="editModeWrite"
 *   [height]="32"
 *   [minWidth]="220"
 *   [randomId]="'appointment-start'"
 *   (dateChange)="dateChanged($event)"
 *   (pickerClosed)="pickerClosed($event)">
 * </date-time-picker-component>
 *
 * Key inputs:
 * - `date` defines the current date-time value in native datetime-local format.
 * - `withInput`, `mode`, `height`, and `minWidth` control display and interaction behavior.
 * - `dateChange` emits the updated value.
 * - `pickerClosed` can be used to react when the picker interaction finishes.
 * ```
 */
@Component({
    selector: 'date-time-picker-component',
    host: {
        '(focusout)': 'onFocusout()'
    },
    imports: [
        CommonModule,
        FormsModule,
        FontAwesomeModule,
        PlatformModule,
        TranslateModule
    ],
    templateUrl: './date-time-picker.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./date-time-picker.component.scss']
})
export class DateTimePickerComponent implements OnInit {
    platform = inject(Platform);

    readonly date = model<string | null>('');
    readonly currentDate = linkedSignal(() => this.date());
    readonly withInput = input<boolean | undefined>(true); // shows only calender btn
    readonly mode = input<EditMode>(EditMode.WRITE);
    readonly height = input<number>();
    readonly minWidth = input<number>();
    readonly randomId = input<string | undefined>(
        Math.floor(Math.random() * 16777215).toString(16)
    );

    readonly pickerClosed = output<boolean>();

    readonly dateTimePickerRef = viewChild<ElementRef>('dateTimePicker');

    faCalender: IconDefinition = Icons.faCalendar;
    showOverlayBtn = true;

    modes: typeof EditMode = EditMode;

    ngOnInit() {
        //hide overlay button on ios, safari or webkit because it does not work
        if (this.platform.IOS || this.platform.SAFARI || this.platform.WEBKIT) {
            this.showOverlayBtn = false;
        }
    }

    /**
     * Show menu to input type date
     */
    showDatePicker() {
        const dateTimePickerRef = this.dateTimePickerRef();
        if (dateTimePickerRef) {
            dateTimePickerRef.nativeElement.showPicker();
            dateTimePickerRef.nativeElement.focus();
        }
    }

    /**
     * Use focusout instead of change, because change is triggered on every character changed
     * the element loses its focus on an emit events an stops so the input
     * focusout is only called if the focus is out and the change has been completed
     */

    onFocusout() {
        this.date.set(this.currentDate());
    }
}

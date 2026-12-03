import { CommonModule, formatDate } from '@angular/common';
import {
    Component,
    OnInit,
    inject,
    ChangeDetectionStrategy,
    output,
    input,
    linkedSignal,
    model
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { Platform, PlatformModule } from '@angular/cdk/platform';
import { cloneDeep } from 'lodash';
import { TranslateService } from '@ngx-translate/core';
import { Icons } from '../../model/icons';

/**
 * Component to select date
 *
 * @howToUse
 * ```
 * <date-picker-component
 *   [date]="selectedDate"
 *   [withInput]="true"
 *   [clear]="true"
 *   [randomId]="'start-date-picker'"
 *   (dateChanged)="dateChanged($event)">
 * </date-picker-component>
 *
 * Key inputs:
 * - `date` defines the current value.
 * - `withInput` controls whether the native date input is shown.
 * - `clear` controls whether the current date can be cleared.
 * - `randomId` can be set explicitly when deterministic DOM ids are needed.
 * ```
 */
@Component({
    selector: 'date-picker-component',
    imports: [CommonModule, FormsModule, FontAwesomeModule, PlatformModule],
    templateUrl: './date-picker.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./date-picker.component.scss']
})
export class DatePickerComponent implements OnInit {
    platform = inject(Platform);
    private translateService = inject(TranslateService);

    readonly date = input<Date | string>();
    readonly currentDate = linkedSignal(() => this.date()); // date is string after change in date picker
    readonly withInput = input<boolean | undefined>(true);
    readonly clear = input<boolean | undefined>(true);
    readonly randomId = input<string | undefined>(
        Math.floor(Math.random() * 16777215).toString(16)
    );

    readonly dateChanged = output<Date>();

    faCalender: IconDefinition = Icons.faCalendar;
    showOverlayBtn = true;

    dateBefore: Date | string = '';

    ngOnInit() {
        //hide overlay button on ios, safari or webkit because it does not work
        if (this.platform.IOS || this.platform.SAFARI || this.platform.WEBKIT) {
            this.showOverlayBtn = false;
        }

        const date = this.currentDate();
        if (date) {
            this.dateBefore = cloneDeep(date);
        }
    }

    /**
     * Changes selected date
     */
    changeDate(value: string | Date | undefined): void {
        this.currentDate.set(value);
        const date = this.currentDate();
        if (date) {
            const parsedDate = typeof date === 'string' ? new Date(date) : date;
            this.currentDate.set(parsedDate);
            this.dateBefore = cloneDeep(parsedDate);
            this.dateChanged.emit(parsedDate);
        } else {
            // date is cleared by clear button
            // note: clear button is not shown in every browser -> handle state
            // if date is invalid date and clearing is false/ not supported -> reset invalid date with date before
            if (!this.clear()) {
                const restoredDate = new Date(this.dateBefore);
                this.currentDate.set(restoredDate);
                this.dateBefore = cloneDeep(restoredDate);

                const inputDateElement: HTMLInputElement | null =
                    document.querySelector('#date-input-' + this.randomId());

                const localeId =
                    this.translateService.getCurrentLang() +
                    '-' +
                    this.translateService.getCurrentLang().toUpperCase();

                if (inputDateElement) {
                    inputDateElement.value = formatDate(
                        restoredDate,
                        'yyyy-MM-dd',
                        localeId
                    );
                }
            }
        }
    }

    /**
     * Show menu to input type date
     */
    showDatePicker() {
        const inputDateElement: HTMLInputElement | null =
            document.querySelector('#date-input-' + this.randomId());
        if (inputDateElement) {
            inputDateElement.showPicker();
        }
    }
}

import {
    Component,
    inject,
    ChangeDetectionStrategy,
    input,
    model
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition, faCalendar } from '@fortawesome/free-solid-svg-icons';
import { Platform, PlatformModule } from '@angular/cdk/platform';
import { DatePickerComponent } from '../date-picker/date-picker.component';

/**
 * Component select date
 *
 * @howToUse
 * ```
 * <date-range-picker-component
 *   [startDate]="startDate"
 *   [endDate]="endDate"
 *   [randomIdStart]="'range-start'"
 *   [randomIdEnd]="'range-end'"
 *   (startDateChange)="startDateChanged($event)"
 *   (endDateChange)="endDateChanged($event)">
 * </date-range-picker-component>
 *
 * Key inputs:
 * - `startDate` and `endDate` define the selected range.
 * - `startDateChange` and `endDateChange` emit updates independently.
 * - `randomIdStart` and `randomIdEnd` can be set explicitly for stable DOM ids.
 * ```
 */
@Component({
    selector: 'date-range-picker-component',
    imports: [
        FormsModule,
        FontAwesomeModule,
        PlatformModule,
        DatePickerComponent
    ],
    templateUrl: './date-range-picker.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./date-range-picker.component.scss']
})
export class DateRangePickerComponent {
    platform = inject(Platform);

    readonly startDate = model<Date>(new Date());

    readonly endDate = model<Date>(new Date());

    readonly randomIdStart = input<string | undefined>(
        Math.floor(Math.random() * 16777215).toString(16)
    );
    readonly randomIdEnd = input<string | undefined>(
        Math.floor(Math.random() * 16777215).toString(16)
    );

    faCalender: IconDefinition = faCalendar;
    randomId: string = Math.floor(Math.random() * 16777215).toString(16);

    /**
     * Changes selected date
     */
    startChanged(date: Date): void {
        this.startDate.set(date);
    }

    /**
     * Changes selected date
     */
    endChanged(date: Date): void {
        this.endDate.set(date);
    }
}

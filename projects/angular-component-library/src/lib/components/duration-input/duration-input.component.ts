import {
    Component,
    OnChanges,
    ChangeDetectionStrategy,
    output,
    input,
    linkedSignal,
    model
} from '@angular/core';
import {
    FormControl,
    FormGroup,
    FormsModule,
    ReactiveFormsModule,
    Validators
} from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { EditMode } from '../../model/edit-mode.enum';

/**
 * Component to select duration
 *
 * @howToUse
 * ```
 * <duration-input-component
 *   [(seconds)]="retentionTimeInSeconds"
 *   [mode]="editModeWrite"
 *   [maxDuration]="86400"
 *   [height]="32">
 * </duration-input-component>
 *
 * Key inputs:
 * - `seconds` enables two-way binding for the total duration value.
 * - `mode` switches between interactive and read-only behavior.
 * - `maxDuration` limits the maximum allowed duration in seconds.
 * - `height` controls the input height.
 * ```
 */
@Component({
    selector: 'duration-input-component',
    imports: [TranslateModule, FormsModule, ReactiveFormsModule],
    templateUrl: './duration-input.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./duration-input.component.scss']
})
export class DurationInputComponent implements OnChanges {
    readonly seconds = input<string | number>(0);
    readonly currentSeconds = linkedSignal(() => this.seconds());
    readonly mode = input<EditMode>(EditMode.WRITE);
    readonly maxDuration = input<number>();
    readonly height = input<number>();

    readonly secondsChange = output<number>();

    minutes = 0;
    hours = 0;
    days = 0;

    durationInputForm = new FormGroup({
        days: new FormControl('', [
            Validators.required,
            Validators.min(0),
            Validators.max(365)
        ]),
        hours: new FormControl('', [
            Validators.required,
            Validators.min(0),
            Validators.max(24)
        ]),
        minutes: new FormControl('', [
            Validators.required,
            Validators.min(0),
            Validators.max(60)
        ])
    });

    modes: typeof EditMode = EditMode;

    randomId: string = Math.floor(Math.random() * 16777215).toString(16);

    numSeconds = 0;

    ngOnChanges(): void {
        const seconds = this.currentSeconds();
        if (seconds) {
            this.numSeconds = seconds as number;
            this.days = Math.floor((seconds as number) / 60 / 60 / 24);
            this.hours =
                Math.floor((seconds as number) / 3600) - this.days * 24;
            this.minutes = Math.floor(((seconds as number) % 3600) / 60);
        }
    }

    /**
     * Duration changed
     */
    durationChanged(): void {
        const dayToSeconds = Math.floor(this.days * 60 * 60 * 24);
        const hourToSeconds = Math.floor(this.hours * 3600);
        const minutesToSeconds = Math.floor(this.minutes * 60);

        let seconds = dayToSeconds + hourToSeconds + minutesToSeconds;
        const maxDuration = this.maxDuration();
        if (maxDuration && seconds > maxDuration) {
            seconds = maxDuration;
        }
        this.currentSeconds.set(seconds);
        this.numSeconds = seconds;
        this.secondsChange.emit(seconds);
    }
}

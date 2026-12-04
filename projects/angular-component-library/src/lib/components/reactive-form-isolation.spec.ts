import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
    FormControl,
    FormGroup,
    FormGroupDirective,
    NgModel,
    ReactiveFormsModule
} from '@angular/forms';
import { By } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { ToggleBtnComponent } from './toggle-btn/toggle-btn.component';
import { SearchInputComponent } from './search-input/search-input.component';
import { InputComponent } from './input/input.component';
import { DatePickerComponent } from './date-picker/date-picker.component';
import { DateTimePickerComponent } from './date-time-picker/date-time-picker.component';
import { DateRangePickerComponent } from './date-range-picker/date-range-picker.component';
import { DurationInputComponent } from './duration-input/duration-input.component';

@Component({
    imports: [
        ReactiveFormsModule,
        ToggleBtnComponent,
        SearchInputComponent,
        InputComponent,
        DatePickerComponent,
        DateTimePickerComponent,
        DateRangePickerComponent,
        DurationInputComponent
    ],
    template: `
        <form [formGroup]="form">
            <input formControlName="title" />
            <toggle-btn-component
                [(checked)]="checked"
                [isDisabled]="disabled()"
                (checkedChange)="toggleChanges.push($event)" />
            <search-input-component
                [(filter)]="filter"
                (filterChange)="filterChanges.push($event)" />
            <input-component
                [(input)]="text"
                (inputChange)="textChanges.push($event)" />
            <date-picker-component
                [date]="date()"
                (dateChanged)="dateChanges.push($event)" />
            <date-time-picker-component
                [(date)]="dateTime"
                (dateChange)="dateTimeChanges.push($event)" />
            <date-range-picker-component
                [(startDate)]="start"
                [(endDate)]="end"
                (startDateChange)="startChanges.push($event)"
                (endDateChange)="endChanges.push($event)" />
            <duration-input-component
                [(seconds)]="seconds"
                (secondsChange)="durationChanges.push($event)" />
        </form>
    `
})
class ReactiveFormIsolationHost {
    form = new FormGroup({ title: new FormControl('parent') });
    checked = signal(true);
    disabled = signal(false);
    filter = signal('search');
    text = signal<string | number>('initial');
    date = signal('2026-01-01');
    dateTime = signal<string | null>('2026-01-01T10:00');
    start = signal(new Date('2026-01-01'));
    end = signal(new Date('2026-01-31'));
    seconds = signal<string | number>(90060);
    toggleChanges: boolean[] = [];
    filterChanges: string[] = [];
    textChanges: (string | number)[] = [];
    dateChanges: Date[] = [];
    dateTimeChanges: (string | null)[] = [];
    startChanges: Date[] = [];
    endChanges: Date[] = [];
    durationChanges: number[] = [];
}

describe('Internal ngModel controls inside a reactive parent form', () => {
    let fixture: ComponentFixture<ReactiveFormIsolationHost>;
    let host: ReactiveFormIsolationHost;
    let warnings: jasmine.Spy;

    async function settle() {
        fixture.detectChanges();
        await fixture.whenStable();
    }

    function field(selector: string): HTMLInputElement {
        return fixture.nativeElement.querySelector(selector);
    }

    async function edit(selector: string, value: string) {
        const input = field(selector);
        input.value = value;
        input.dispatchEvent(new Event('input'));
        await settle();
        return input;
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [TranslateModule.forRoot()]
        });
        warnings = spyOn(console, 'warn').and.callThrough();
        fixture = TestBed.createComponent(ReactiveFormIsolationHost);
        host = fixture.componentInstance;
        await settle();
    });

    afterEach(() => {
        expect(Object.keys(host.form.controls)).toEqual(['title']);
        expect(host.form.getRawValue()).toEqual({ title: 'parent' });
        expect(host.form.pristine).toBeTrue();
        expect(
            warnings.calls
                .allArgs()
                .some((args) =>
                    args.some((arg) => String(arg).includes('NG01354'))
                )
        ).toBeFalse();
    });

    it('keeps every internal control out of the parent form', () => {
        const models = fixture.debugElement.queryAll(By.directive(NgModel));
        // Includes both nested range datepickers and all three duration fields.
        expect(models.length).toBe(10);
        for (const element of models) {
            const model = element.injector.get(NgModel);
            expect(model.options?.standalone).toBeTrue();
            expect(model.formDirective).toBeNull();
        }
        const parent = fixture.debugElement
            .query(By.directive(FormGroupDirective))
            .injector.get(FormGroupDirective);
        expect(parent.directives.map((control) => control.name)).toEqual([
            'title'
        ]);
    });

    it('preserves toggle events, parent updates and disabled behavior', async () => {
        const toggle = field('toggle-btn-component input');
        toggle.click();
        await settle();
        expect(host.checked()).toBeFalse();
        expect(host.toggleChanges).toEqual([false]);

        host.checked.set(true);
        host.disabled.set(true);
        await settle();
        expect(toggle.checked).toBeTrue();
        expect(toggle.disabled).toBeTrue();
        toggle.click();
        await settle();
        expect(host.checked()).toBeTrue();
        expect(host.toggleChanges).toEqual([false]);

        host.disabled.set(false);
        await settle();
        expect(toggle.disabled).toBeFalse();
        toggle.click();
        await settle();
        expect(host.checked()).toBeFalse();
        expect(host.toggleChanges).toEqual([false, false]);
    });

    it('preserves input and search model bindings and clear events', async () => {
        await edit('input-component input', 'edited');
        await edit('search-input-component input', 'query');
        expect(host.text()).toBe('edited');
        expect(host.textChanges).toEqual(['edited']);
        expect(host.filter()).toBe('query');
        expect(host.filterChanges).toEqual(['query']);

        fixture.nativeElement
            .querySelector('search-input-component button')
            .click();
        await settle();
        expect(host.filter()).toBe('');
        expect(host.filterChanges).toEqual(['query', '']);

        host.text.set('parent text');
        host.filter.set('parent search');
        await settle();
        expect(field('input-component input').value).toBe('parent text');
        expect(field('search-input-component input').value).toBe(
            'parent search'
        );
        expect(host.textChanges).toEqual(['edited']);
        expect(host.filterChanges).toEqual(['query', '']);
    });

    it('preserves date input updates and dateChanged events', async () => {
        await edit('form > date-picker-component input', '2026-02-02');
        expect(host.dateChanges).toEqual([new Date('2026-02-02')]);
        host.date.set('2026-03-03');
        await settle();
        expect(field('form > date-picker-component input').value).toBe(
            '2026-03-03'
        );
        expect(host.dateChanges.length).toBe(1);
    });

    it('commits date-time edits once on focusout', async () => {
        const input = await edit(
            'date-time-picker-component input',
            '2026-02-02T11:30'
        );
        expect(host.dateTime()).toBe('2026-01-01T10:00');
        expect(host.dateTimeChanges).toEqual([]);
        input.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
        await settle();
        expect(host.dateTime()).toBe('2026-02-02T11:30');
        expect(host.dateTimeChanges).toEqual(['2026-02-02T11:30']);
        input.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
        await settle();
        expect(host.dateTimeChanges.length).toBe(1);
        host.dateTime.set('2026-03-03T12:00');
        await settle();
        expect(input.value).toBe('2026-03-03T12:00');
        expect(host.dateTimeChanges.length).toBe(1);
    });

    it('forwards nested range picker edits independently', async () => {
        await edit(
            'date-range-picker-component date-picker-component:first-child input',
            '2026-02-01'
        );
        await edit(
            'date-range-picker-component date-picker-component:last-child input',
            '2026-02-28'
        );
        expect(host.start()).toEqual(new Date('2026-02-01'));
        expect(host.end()).toEqual(new Date('2026-02-28'));
        expect(host.startChanges).toEqual([new Date('2026-02-01')]);
        expect(host.endChanges).toEqual([new Date('2026-02-28')]);
    });

    it('keeps duration fields local and emits seconds on change', async () => {
        for (const [part, value] of [
            ['days', '2'],
            ['hours', '3'],
            ['minutes', '4']
        ]) {
            const input = await edit(
                `duration-input-component input[aria-label="duration-${part}"]`,
                value
            );
            input.dispatchEvent(new Event('change'));
            await settle();
        }
        expect(host.seconds()).toBe(183840);
        expect(host.durationChanges).toEqual([176460, 183660, 183840]);
        host.seconds.set(3600);
        await settle();
        expect(
            field('duration-input-component input[aria-label="duration-days"]')
                .value
        ).toBe('0');
        expect(
            field('duration-input-component input[aria-label="duration-hours"]')
                .value
        ).toBe('1');
        expect(
            field(
                'duration-input-component input[aria-label="duration-minutes"]'
            ).value
        ).toBe('0');
        expect(host.durationChanges.length).toBe(3);
    });
});

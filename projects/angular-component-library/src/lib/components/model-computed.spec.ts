import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { BorderedBtnComponent } from './bordered-btn/bordered-btn.component';
import { DropzoneComponent } from './dropzone/dropzone.component';
import { DateTimePickerComponent } from './date-time-picker/date-time-picker.component';
import { DateRangePickerComponent } from './date-range-picker/date-range-picker.component';
import { DatePickerComponent } from './date-picker/date-picker.component';

describe('Models and computed component values', () => {
    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [TranslateModule.forRoot()]
        });
    });

    it('updates appearance and host classes when their inputs change', () => {
        const fixture = TestBed.createComponent(BorderedBtnComponent);
        fixture.componentRef.setInput('classStyle', 'delete');
        fixture.detectChanges();
        expect(
            fixture.nativeElement
                .querySelector('button')
                .classList.contains('delete')
        ).toBeTrue();

        fixture.componentRef.setInput('appearance', 'gray');
        fixture.componentRef.setInput('customClass', 'updated-button');
        fixture.detectChanges();
        expect(
            fixture.nativeElement
                .querySelector('button')
                .classList.contains('gray')
        ).toBeTrue();
        expect(
            fixture.nativeElement
                .querySelector('button')
                .classList.contains('delete')
        ).toBeFalse();
        expect(
            fixture.nativeElement.classList.contains('updated-button')
        ).toBeTrue();
    });

    it('refreshes computed file summaries after additions and removals', () => {
        const fixture = TestBed.createComponent(DropzoneComponent);
        const component = fixture.componentInstance;
        const first = new File(['first'], 'first.json', { lastModified: 1 });
        const second = new File(['second'], 'second.json', { lastModified: 2 });
        expect(component.uploadedFilesSummeryTxt()).toBe('0 uploaded file(s)');
        component.addFile([first, second]);
        expect(component.uploadedFilesSummeryTxt()).toBe('2 uploaded file(s)');
        component.removeFile(first);
        expect(component.uploadedFilesSummeryTxt()).toBe('1 uploaded file(s)');
        fixture.componentRef.setInput('maxSizeOfFiles', null);
        expect(component.hasMaxSizeLimit()).toBeFalse();
        expect(component.maxSizeInMb()).toBeNull();
    });

    it('commits date-time edits on focusout and emits each changed value once', async () => {
        const fixture = TestBed.createComponent(DateTimePickerComponent);
        fixture.componentRef.setInput('date', '2026-01-01T10:00');
        fixture.detectChanges();
        await fixture.whenStable();
        const changes: (string | null)[] = [];
        fixture.componentInstance.date.subscribe((value) =>
            changes.push(value)
        );
        const input: HTMLInputElement =
            fixture.nativeElement.querySelector('input');
        input.value = '2026-02-02T11:30';
        input.dispatchEvent(new Event('input'));
        fixture.detectChanges();
        await fixture.whenStable();
        expect(changes).toEqual([]);
        expect(fixture.componentInstance.date()).toBe('2026-01-01T10:00');

        input.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
        expect(changes).toEqual(['2026-02-02T11:30']);
        expect(fixture.componentInstance.date()).toBe('2026-02-02T11:30');
        input.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
        expect(changes.length).toBe(1);
    });

    it('forwards datepicker changes into the start and end models independently', () => {
        const fixture = TestBed.createComponent(DateRangePickerComponent);
        const start = new Date('2026-01-01');
        const end = new Date('2026-01-31');
        fixture.componentRef.setInput('startDate', start);
        fixture.componentRef.setInput('endDate', end);
        fixture.detectChanges();
        const starts: Date[] = [];
        const ends: Date[] = [];
        fixture.componentInstance.startDate.subscribe((value) =>
            starts.push(value)
        );
        fixture.componentInstance.endDate.subscribe((value) =>
            ends.push(value)
        );
        const pickers = fixture.debugElement.queryAll(
            By.directive(DatePickerComponent)
        );
        const newStart = new Date('2026-02-01');
        const newEnd = new Date('2026-02-28');
        pickers[0].componentInstance.dateChanged.emit(newStart);
        pickers[1].componentInstance.dateChanged.emit(newEnd);
        expect(starts).toEqual([newStart]);
        expect(ends).toEqual([newEnd]);
        expect(fixture.componentInstance.startDate()).toBe(newStart);
        expect(fixture.componentInstance.endDate()).toBe(newEnd);
    });
});

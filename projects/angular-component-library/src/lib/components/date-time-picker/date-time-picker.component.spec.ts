import { TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { DateTimePickerComponent } from './date-time-picker.component';
import { EditMode } from '../../model/edit-mode.enum';

describe('DateTimePickerComponent signal query', () => {
    it('updates the input reference when the edit mode changes', async () => {
        TestBed.configureTestingModule({
            imports: [TranslateModule.forRoot()]
        });
        const fixture = TestBed.createComponent(DateTimePickerComponent);
        fixture.componentRef.setInput('mode', EditMode.READ);
        fixture.detectChanges();
        expect(fixture.componentInstance.dateTimePickerRef()).toBeUndefined();
        expect(() => fixture.componentInstance.showDatePicker()).not.toThrow();

        fixture.componentRef.setInput('mode', EditMode.WRITE);
        fixture.detectChanges();
        await fixture.whenStable();
        const input = fixture.nativeElement.querySelector('input');
        expect(input).not.toBeNull();
        expect(
            fixture.componentInstance.dateTimePickerRef()?.nativeElement
        ).toBe(input);

        fixture.componentRef.setInput('mode', EditMode.READ);
        fixture.detectChanges();
        expect(fixture.componentInstance.dateTimePickerRef()).toBeUndefined();
    });
});

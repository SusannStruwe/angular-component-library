import { Component, signal, input, output, model } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InputComponent } from './input/input.component';
import { SearchInputComponent } from './search-input/search-input.component';
import { CheckboxComponent } from './checkbox/checkbox.component';
import { ToggleBtnComponent } from './toggle-btn/toggle-btn.component';
import { SelectComponent } from './select/select.component';
import { SelectItem } from '../model/select-item.model';

@Component({
    selector: 'signal-bindings-test-host',
    imports: [
        InputComponent,
        SearchInputComponent,
        CheckboxComponent,
        ToggleBtnComponent
    ],
    template: `
        <input-component
            [(input)]="text"
            (inputChange)="textChanges.push($event)" />
        <search-input-component
            [(filter)]="filter"
            (filterChange)="filterChanges.push($event)" />
        <checkbox-component
            [(value)]="checked"
            (valueChange)="checkedChanges.push($event)" />
        <toggle-btn-component
            [(checked)]="enabled"
            (checkedChange)="toggleChanges.push($event)" />
    `
})
class SignalBindingsTestHost {
    text = signal<string | number>('initial');
    filter = signal('search');
    checked = signal(false);
    enabled = signal(true);
    textChanges: (string | number)[] = [];
    filterChanges: string[] = [];
    checkedChanges: boolean[] = [];
    toggleChanges: boolean[] = [];
}

describe('Signal input and output bindings', () => {
    let fixture: ComponentFixture<SignalBindingsTestHost>;

    beforeEach(async () => {
        fixture = TestBed.createComponent(SignalBindingsTestHost);
        fixture.detectChanges();
        await fixture.whenStable();
    });

    it('updates the parent once for an input edit and accepts subsequent parent updates', async () => {
        const field: HTMLInputElement = fixture.nativeElement.querySelector(
            'input-component input'
        );
        field.value = 'edited';
        field.dispatchEvent(new Event('input'));
        fixture.detectChanges();
        await fixture.whenStable();
        expect(fixture.componentInstance.text()).toBe('edited');
        expect(fixture.componentInstance.textChanges).toEqual(['edited']);

        fixture.componentInstance.text.set('from parent');
        fixture.detectChanges();
        await fixture.whenStable();
        expect(field.value).toBe('from parent');
        expect(fixture.componentInstance.textChanges).toEqual(['edited']);
    });

    it('clears the search filter through the existing filterChange output', () => {
        const clearButton: HTMLButtonElement =
            fixture.nativeElement.querySelector(
                'search-input-component button'
            );
        clearButton.click();
        fixture.detectChanges();
        expect(fixture.componentInstance.filter()).toBe('');
        expect(fixture.componentInstance.filterChanges).toEqual(['']);
    });

    it('preserves checkbox two-way binding and emits one event per change', () => {
        const checkbox: HTMLInputElement = fixture.nativeElement.querySelector(
            'checkbox-component input'
        );
        checkbox.click();
        fixture.detectChanges();
        expect(fixture.componentInstance.checked()).toBeTrue();
        expect(fixture.componentInstance.checkedChanges).toEqual([true]);

        fixture.componentInstance.checked.set(false);
        fixture.detectChanges();
        expect(checkbox.checked).toBeFalse();
        expect(fixture.componentInstance.checkedChanges).toEqual([true]);
    });

    it('preserves toggle two-way binding without duplicate events', async () => {
        const toggle: HTMLInputElement = fixture.nativeElement.querySelector(
            'toggle-btn-component input'
        );
        toggle.click();
        fixture.detectChanges();
        await fixture.whenStable();
        expect(fixture.componentInstance.enabled()).toBeFalse();
        expect(fixture.componentInstance.toggleChanges).toEqual([false]);
    });

    it('emits the new selection and closed menu state', () => {
        const selectFixture = TestBed.createComponent(SelectComponent);
        const first = new SelectItem('First');
        const second = new SelectItem('Second');
        selectFixture.componentRef.setInput('items', [first, second]);
        selectFixture.componentRef.setInput('selectedItem', first);
        selectFixture.componentRef.setInput('show', true);
        const selected: SelectItem[] = [];
        const shown: (boolean | undefined)[] = [];
        selectFixture.componentInstance.itemSelected.subscribe((value) =>
            selected.push(value)
        );
        selectFixture.componentInstance.show.subscribe((value) =>
            shown.push(value)
        );
        selectFixture.detectChanges();

        selectFixture.componentInstance.selectElement(second);
        expect(selected).toEqual([second]);
        expect(shown).toEqual([false]);
        selectFixture.detectChanges();
        expect(
            selectFixture.nativeElement
                .querySelector('.select-text')
                .textContent.trim()
        ).toBe('Second');
    });
});

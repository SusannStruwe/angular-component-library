import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TabsViewComponent, templateMock } from './tabs-view.component';
import { FontAwesomeTestingModule } from '@fortawesome/angular-fontawesome/testing';
import { TabComponent } from './tab/tab.component';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { By } from '@angular/platform-browser';

@Component({
    selector: 'tabs-view-mock-component',
    standalone: true,
    imports: [TabsViewComponent, TabComponent, FontAwesomeTestingModule],
    changeDetection: ChangeDetectionStrategy.Eager,
    template: templateMock
})
class TabsViewMockComponent {
    selectedTabChanged(_: any): void {
        // no-op
    }
}

describe('TabsViewComponent', () => {
    let component: TabsViewMockComponent;
    let fixture: ComponentFixture<TabsViewMockComponent>;

    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [],
            imports: [
                TabsViewMockComponent,
                TabsViewComponent,
                FontAwesomeTestingModule,
                TabComponent
            ],
            providers: []
        });

        fixture = TestBed.createComponent(TabsViewMockComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create tabs view component', () => {
        expect(component).toBeTruthy();
    });

    it('finds projected tabs and selects the first tab initially', () => {
        const tabsView: TabsViewComponent = fixture.debugElement.query(
            By.directive(TabsViewComponent)
        ).componentInstance;
        expect(tabsView.tabs().length).toBe(2);
        expect(tabsView.tabs()[0].currentActive()).toBeTrue();
        expect(tabsView.tabs()[1].currentActive()).toBeFalse();
    });

    it('switches the active tab and emits its title', () => {
        const changed = spyOn(component, 'selectedTabChanged');
        const tabsView: TabsViewComponent = fixture.debugElement.query(
            By.directive(TabsViewComponent)
        ).componentInstance;
        fixture.debugElement.queryAll(By.css('li'))[1].nativeElement.click();
        fixture.detectChanges();
        expect(tabsView.tabs()[0].currentActive()).toBeFalse();
        expect(tabsView.tabs()[1].currentActive()).toBeTrue();
        expect(changed).toHaveBeenCalledOnceWith('Tab 2');
    });

    it('renders safely without projected tabs', () => {
        const emptyFixture = TestBed.createComponent(TabsViewComponent);
        expect(() => emptyFixture.detectChanges()).not.toThrow();
        expect(emptyFixture.componentInstance.tabs()).toEqual([]);
    });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FontAwesomeTestingModule } from '@fortawesome/angular-fontawesome/testing';
import { ModalComponent } from './modal.component';
import { ModalService } from '../../services/modal.service';
import { take } from 'rxjs';

describe('ModalComponent', () => {
    let component: ModalComponent;
    let fixture: ComponentFixture<ModalComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ModalComponent, FontAwesomeTestingModule],
            providers: []
        }).compileComponents();

        fixture = TestBed.createComponent(ModalComponent);

        component = fixture.componentInstance;
        fixture.componentRef.setInput('id', 'test-modal');

        fixture.detectChanges();
    });

    it('should create modal component', () => {
        expect(component).toBeTruthy();
    });

    it('waits for its own close event and handles it only once per confirmation', () => {
        const service = TestBed.inject(ModalService);
        const element = fixture.nativeElement as HTMLElement;
        component.openCustomModal();
        component.confirmModal();
        service.closeModal('other-modal');
        expect(element.style.display).toBe('flex');
        service.closeModal('test-modal');
        expect(element.style.display).toBe('none');

        component.openCustomModal();
        service.closeModal('test-modal');
        expect(element.style.display).toBe('flex');
    });

    it('handles a synchronous close during confirmation', () => {
        const service = TestBed.inject(ModalService);
        service.onConfirm$
            .pipe(take(1))
            .subscribe((id) => service.closeModal(id));
        component.openCustomModal();
        component.confirmModal();
        expect((fixture.nativeElement as HTMLElement).style.display).toBe(
            'none'
        );
    });

    it('stops waiting for close events when destroyed', () => {
        const service = TestBed.inject(ModalService);
        const element = fixture.nativeElement as HTMLElement;
        component.openCustomModal();
        component.confirmModal();
        fixture.destroy();
        service.closeModal('test-modal');
        expect(element.style.display).toBe('flex');
    });
});

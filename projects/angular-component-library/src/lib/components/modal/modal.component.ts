import { CommonModule } from '@angular/common';
import {
    Component,
    ElementRef,
    OnDestroy,
    OnInit,
    inject,
    ChangeDetectionStrategy,
    input,
    linkedSignal,
    model
} from '@angular/core';
import { FilledBtnComponent } from '../filled-btn/filled-btn.component';
import { BorderedBtnComponent } from '../bordered-btn/bordered-btn.component';
import { IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Subject, filter, switchMap, take } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ModalResult } from '../../model/modal-result.enum';
import { ModalType } from '../../model/modal-type.enum';
import { ModalService } from '../../services/modal.service';
import { Icons } from '../../model/icons';

/**
 * Component to create and show a modal.
 *
 * @howToUse
 * ```
 * <modal-component
 *   [id]="'delete-item-modal'"
 *   [title]="'Delete item'"
 *   [sizeClass]="['m']"
 *   [confirmBtn]="true"
 *   [confirmBtnTxt]="'Delete'"
 *   [showConfirmBtnLoader]="isDeleting"
 *   [confirmDisabled]="false"
 *   [cancelBtn]="true"
 *   [cancelBtnTxt]="'Cancel'"
 *   [deleteBtn]="true"
 *   [deleteBtnTxt]="'Delete permanently'">
 *   <div>
 *       <h2>Do you really want to delete this item?</h2>
 *       <p>This action cannot be undone.</p>
 *   </div>
 * </modal-component>
 *
 * Key inputs:
 * - `id` is required and is used by the modal service.
 * - `title`, `sizeClass`, and projected body content define the modal content.
 * - `confirmBtn`, `cancelBtn`, `deleteBtn`, and their labels control the footer actions.
 * - `showConfirmBtnLoader` and `confirmDisabled` control the confirm action state.
 *
 * Open the modal through the `ModalService` with the configured `id`.
 * ```
 */
@Component({
    selector: 'modal-component',
    imports: [
        CommonModule,
        FilledBtnComponent,
        FontAwesomeModule,
        BorderedBtnComponent
    ],
    templateUrl: './modal.component.html',
    // TODO: Verify service-driven type, description and zIndex updates before using default OnPush.
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./modal.component.scss']
})
export class ModalComponent implements OnInit, OnDestroy {
    private modalService = inject(ModalService);
    private el = inject(ElementRef);

    readonly id = input<string>('');
    readonly title = input(' ');
    readonly currentTitle = linkedSignal(() => this.title());
    readonly confirmBtn = input(true);
    readonly confirmBtnTxt = input<string | undefined>('Ok');
    readonly showConfirmBtnLoader = input(false);
    readonly confirmDisabled = input<boolean | undefined>(false);
    readonly cancelBtn = input<boolean | undefined>(false);
    readonly cancelBtnTxt = input<string | undefined>('Cancel');
    readonly deleteBtn = input<boolean | undefined>(false);
    readonly deleteBtnTxt = input<string | undefined>('Delete');
    readonly sizeClass = input(['m']);

    faLoader: IconDefinition = Icons.faLoader;
    faClose: IconDefinition = Icons.faXmark;
    faCircleInfo: IconDefinition = Icons.faCircleInfo;
    faCircleXmark: IconDefinition = Icons.faCircleXmark;

    type: ModalType = ModalType.custom;
    modalType: typeof ModalType = ModalType;
    modalResult: typeof ModalResult = ModalResult;

    zIndex = 1000; // z-index-6 var TODO read var value from sassHelper Service

    description: string | null = null;
    private element: any;

    private readonly confirmationRequests = new Subject<void>();

    constructor() {
        this.element = this.el.nativeElement;
        this.confirmationRequests
            .pipe(
                switchMap(() =>
                    this.modalService.onClose$.pipe(
                        filter((modalId) => modalId === this.id()),
                        take(1)
                    )
                ),
                takeUntilDestroyed()
            )
            .subscribe(() => {
                this.element.style.display = 'none';
            });
    }

    ngOnInit(): void {
        if (!this.id()) {
            console.error('modal must have an id');
            return;
        }

        document.body.appendChild(this.element);
        this.modalService.addModal(this);
    }

    ngOnDestroy(): void {
        this.modalService.removeModal(this.id());
        this.element.remove();
    }

    /**
     * Opens modal
     */
    openCustomModal(): void {
        this.zIndex = 1000 + this.modalService.modals.length;
        this.type = this.modalType.custom;
        this.element.style.display = 'flex';
    }

    /**
     * Closes modal
     * @param reason
     */
    closeModal(): void {
        this.modalService.closeModal(this.id());
        this.element.style.display = 'none';
    }

    /**
     * Closes and confirms modal
     * @param reason
     */
    confirmModal(): void {
        this.confirmationRequests.next();
        this.modalService.confirmModal(this.id());
    }

    /**
     * Close modal on click outside of modal-content
     */
    handleClickOutside(event: MouseEvent): void {
        const className = (event.target as HTMLElement).className;
        if (className === 'modal') {
            this.modalService.closeModal(this.id());
            this.element.style.display = 'none';
        }
    }

    /**
     * Shows info modal
     */
    openGenericModal(
        title: string,
        description: string,
        modalType: ModalType
    ): void {
        this.type = modalType;
        this.currentTitle.set(title);
        this.description = description;
        this.element.style.display = 'flex';
    }
}

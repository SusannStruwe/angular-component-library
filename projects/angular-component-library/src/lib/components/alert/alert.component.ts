import { CommonModule } from '@angular/common';
import {
    Component,
    ChangeDetectionStrategy,
    input,
    model
} from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { RouterModule } from '@angular/router';
import { Icons } from '../../model/icons';
import { AlertType } from '../../model/alert-type.enum';

/**
 * Component to create and show alert.
 *
 * @howToUse
 * ```
 * <alert-component
 *   [(visibleState)]="showAlert"
 *   [title]="'Saving failed'"
 *   [message]="errorMsg"
 *   [type]="alertTypeError"
 *   [hideCloseBtn]="false"
 *   [navigationLink]="'/logs'"
 *   [navigationLinkLabel]="'Open logs'"
 * ></alert-component>
 *
 * Key inputs:
 * - `visibleState` enables two-way binding for the current visibility.
 * - `title`, `message`, and `type` define the alert content and state.
 * - `hideCloseBtn` controls whether the dismiss action is shown.
 * - `navigationLink` and `navigationLinkLabel` can add an optional action link.
 * ```
 */
@Component({
    selector: 'alert-component',
    imports: [CommonModule, FontAwesomeModule, RouterModule],
    templateUrl: './alert.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./alert.component.scss']
})
export class AlertComponent {
    readonly title = input('');
    // message to display, realized as htmlInput
    readonly message = input('');
    // info, success, error, waring
    readonly type = input<AlertType>(AlertType.SUCCESS);
    // if state is true, alert is shown
    readonly visibleState = model(false);

    readonly hideCloseBtn = input(false);
    readonly navigationLink = input<string>();
    readonly navigationLinkLabel = input<string>();

    //with 'Change' add the end you can realize two-way-binding

    faErrorIcon: IconDefinition = Icons.faError;
    faWarningIcon: IconDefinition = Icons.faWarning;
    faSuccessIcon: IconDefinition = Icons.faSuccess;
    faInfoIcon: IconDefinition = Icons.faInfo;
    faClose: IconDefinition = Icons.faXmark;

    AlertType = AlertType;

    removeAlert(): void {
        this.visibleState.set(false);
    }
}

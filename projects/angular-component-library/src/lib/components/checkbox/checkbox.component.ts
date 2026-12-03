import {
    Component,
    ChangeDetectionStrategy,
    input,
    model
} from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { Icons } from '../../model/icons';
import { EditMode } from '../../model/edit-mode.enum';

/**
 * Component to select or check a value
 *
 * @howToUse
 * ```
 * <checkbox-component
 *   [(value)]="acceptTerms"
 *   [mode]="editModeWrite"
 *   [height]="20">
 * </checkbox-component>
 *
 * Key inputs:
 * - `value` enables two-way binding for the checked state.
 * - `mode` switches between interactive and read-only behavior.
 * - `height` controls the rendered checkbox size.
 * ```
 */
@Component({
    selector: 'checkbox-component',
    imports: [FontAwesomeModule],
    templateUrl: './checkbox.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./checkbox.component.scss']
})
export class CheckboxComponent {
    readonly value = model(false);

    readonly mode = input<EditMode>(EditMode.WRITE);
    readonly height = input<number>();

    modes: typeof EditMode = EditMode;

    faSquare: IconDefinition = Icons.faSquare;
    faSquareCheck: IconDefinition = Icons.faSquareCheck;
    faCheck: IconDefinition = Icons.faCheck;

    randomId: string = Math.floor(Math.random() * 16777215).toString(16);

    toggleValue(): void {
        this.value.set(!this.value());
    }
}

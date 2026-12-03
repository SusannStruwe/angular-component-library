import {
    Component,
    ChangeDetectionStrategy,
    input,
    model
} from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { TranslateModule } from '@ngx-translate/core';
import { Icons } from '../../model/icons';

/**
 * Component to create and show a no-data available.
 *
 * @howToUse
 * ```
 * <no-data-component
 *   [translationKey]="'general.noData'">
 * </no-data-component>
 *
 * Key inputs:
 * - `translationKey` defines the translated message that is shown to the user.
 * ```
 */
@Component({
    selector: 'no-data-component',
    imports: [FontAwesomeModule, TranslateModule],
    templateUrl: './no-data.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./no-data.component.scss']
})
export class NoDataComponent {
    readonly translationKey = input('general.noData');

    faCircleInfo: IconDefinition = Icons.faCircleInfo;
}

import { CommonModule } from '@angular/common';
import {
    Component,
    ChangeDetectionStrategy,
    input,
    model
} from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { AnimationStyle, LoaderStyle } from '../../model/loader-style.enum';

/**
 * Component to create and show a loader/ spinner.
 *
 * @howToUse
 * ```
 * <loader-component
 *   [style.border]="'1px solid #ddd'"
 *   [loaderStyle]="loaderStyleDotLoader2"
 *   [animation]="'linear'"
 *   [label]="'Loading data...'"
 *   [paddingTop]="'80px'">
 * </loader-component>
 *
 * Key inputs:
 * - `loaderStyle` controls the visual loader variant.
 * - `animation` controls the timing function.
 * - `label` adds optional descriptive text.
 * - `paddingTop` controls the vertical spacing around the loader.
 * ```
 */
@Component({
    selector: 'loader-component',
    imports: [CommonModule, FontAwesomeModule],
    templateUrl: './loader.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./loader.component.scss']
})
export class LoaderComponent {
    readonly loaderStyle = input<LoaderStyle>();
    //example -> linear, ease
    readonly animation = input<string | AnimationStyle>();

    readonly label = input<string>();

    readonly paddingTop = input<string | undefined>('20%');
}

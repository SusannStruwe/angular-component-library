import { CommonModule } from '@angular/common';
import {
    Component,
    OnInit,
    inject,
    ChangeDetectionStrategy,
    input,
    model,
    computed,
    ChangeDetectorRef
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ClickOutsideDirective } from '../../directives/click-outside.directive';

/**
 * Component to show and hide content by button click
 *
 * @howToUse
 * ```
 * <collapsible-component
 *     [(show)]="showAdvancedSettings"
 *     [customClass]="'simple my-app-collapsible'">
 *     <div header #collapsible>
 *         Advanced settings
 *     </div>
 *     <div content #collapsibleContent>
 *         Content shown when the collapsible is open.
 *     </div>
 * </collapsible-component>
 *
 * Key inputs:
 * - `show` enables two-way binding for the open state.
 * - `customClass` can be used to pass additional project-specific classes.
 * - Content is projected through the `header` and `content` slots.
 * ```
 */
@Component({
    selector: 'collapsible-component',
    host: {
        '[class]': 'hostClassName()'
    },
    imports: [CommonModule, FontAwesomeModule, FormsModule],
    templateUrl: './collapsible.component.html',
    // TODO: Verify initialization without manual detectChanges before using default OnPush.
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./collapsible.component.scss']
})
export class CollapsibleComponent implements OnInit {
    private changeDetector = inject(ChangeDetectorRef);

    /** Optional custom CSS classes for project-specific styling. */
    readonly customClass = input('');
    /** @deprecated Use customClass instead. */
    readonly classStyles = input('');
    readonly show = model(false);

    ngOnInit(): void {
        this.changeDetector.detectChanges();
    }

    readonly customClassName = computed(() => {
        return this.customClass() || this.classStyles();
    });

    readonly hostClassName = computed(() => {
        return this.customClassName();
    });

    collapseContent(): void {
        this.show.set(!this.show());
    }
}

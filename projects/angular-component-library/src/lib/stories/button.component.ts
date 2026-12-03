import { CommonModule } from '@angular/common';
import {
    Component,
    ChangeDetectionStrategy,
    output,
    input,
    computed
} from '@angular/core';

@Component({
    selector: 'storybook-button',
    imports: [CommonModule],
    template: ` <button
        type="button"
        (click)="clickBtn.emit($event)"
        [ngClass]="classes()"
        [ngStyle]="{ 'background-color': backgroundColor() }">
        {{ label() }}
    </button>`,
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./button.css']
})
export class ButtonComponent {
    /** Is this the principal call to action on the page? */
    readonly primary = input(false);

    /** What background color to use */
    readonly backgroundColor = input<string>();

    /** How large should the button be? */
    readonly size = input<'small' | 'medium' | 'large'>('medium');

    /**
     * Button contents
     *
     * @required
     */
    readonly label = input('Button');

    /** Optional click handler */
    readonly clickBtn = output<Event>();

    readonly classes = computed(() => {
        const mode = this.primary()
            ? 'storybook-button--primary'
            : 'storybook-button--secondary';

        return ['storybook-button', `storybook-button--${this.size()}`, mode];
    });
}

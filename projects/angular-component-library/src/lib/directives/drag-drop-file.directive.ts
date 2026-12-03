import { Directive, output } from '@angular/core';

/**
 * Directive to handle droped file event in dropzone
 *
 * @howToUse
 * ```
 * <some-element dragDropFile (filesChangeEmitter)="onFileChange($event)">...</some-element>
 * ```
 */
@Directive({
    selector: '[dragDropFile]',
    host: {
        '[style.border]': 'borderStyle',
        '[style.border-color]': 'borderColor',
        '[style.border-radius]': 'borderRadius',
        '(dragover)': 'onDragOver($event)',
        '(dragleave)': 'onDragLeave($event)',
        '(drop)': 'onDrop($event)'
    }
})
export class FileDragNDropDirective {
    readonly filesChangeEmitter = output<File[]>();

    borderStyle = '2px dashed';
    borderColor = '#aaa';
    borderRadius = '3px';

    public onDragOver(evt: Event) {
        evt.preventDefault();
        evt.stopPropagation();

        const bodyStyles = window.getComputedStyle(document.body);
        const primayColor = bodyStyles.getPropertyValue('--accent-color');
        this.borderColor = primayColor;
        this.borderStyle = '2px solid';
    }

    public onDragLeave(evt: Event) {
        evt.preventDefault();
        evt.stopPropagation();
        this.borderColor = '#aaa';
        this.borderStyle = '2px dashed';
    }

    public onDrop(evt: any) {
        evt.preventDefault();
        evt.stopPropagation();
        this.borderColor = '#aaa';
        this.borderStyle = '2px dashed';
        const files = evt.dataTransfer.files;
        const valid_files: Array<File> = files;
        this.filesChangeEmitter.emit(valid_files);
    }
}

import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import {
    Component,
    inject,
    output,
    input,
    linkedSignal,
    computed,
    model
} from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { TranslateService } from '@ngx-translate/core';
import { FileDragNDropDirective } from '../../directives/drag-drop-file.directive';
import { Icons } from '../../model/icons';
import { FileListDisplayMode } from '../../model/file-list-display-mode.type';

/**
 * Component to upload files by drag and drop or simple upload button
 *
 * @howToUse
 * ```
 * <dropzone-component
 *   [files]="planningInputFiles"
 *   choseFileLabel="Choose files"
 *   title="Drop ZIP or JSON files here"
 *   subtitle="Multiple files can be selected at the same time."
 *   [icon]="faUpload"
 *   [showButtonIcon]="true"
 *   fileListDisplay="summary"
 *   [allowedExtension]="['zip', 'json']"
 *   [fileArrayLength]="100"
 *   [maxSizeOfFiles]="5000"
 *   height="140px"
 *   width="100%"
 *   (filesChanged)="filesChanged($event)">
 * </dropzone-component>
 *
 * Key inputs:
 * - `files` contains the current file list.
 * - `allowedExtension`, `fileArrayLength`, and `maxSizeOfFiles` validate incoming files.
 * - `title`, `subtitle`, `icon`, and `showButtonIcon` control the visible dropzone content.
 * - `fileListDisplay`, `height`, and `width` control presentation and layout.
 * ```
 */
@Component({
    selector: 'dropzone-component',
    imports: [CommonModule, FontAwesomeModule, FileDragNDropDirective],
    templateUrl: './dropzone.component.html',
    styleUrls: ['./dropzone.component.scss']
})
export class DropzoneComponent {
    private translate = inject(TranslateService);
    private readonly locale = toSignal(
        this.translate.onLangChange.pipe(map((event) => event.lang)),
        { initialValue: this.translate.getCurrentLang() }
    );

    readonly allowedExtension = input<string[]>(['json']);
    readonly choseFileLabel = input<string>('');
    readonly title = input<string>();
    readonly subtitle = input<string>();
    readonly icon = input<IconDefinition>();
    readonly showButtonIcon = input(true);
    readonly fileListDisplay = input<FileListDisplayMode>('detailed');
    readonly fileArrayLength = input(100);
    readonly files = input<File[]>([]);
    readonly currentFiles = linkedSignal(() => this.files());
    readonly maxSizeOfFiles = input<number | null>(5000); // 5 MB total
    readonly height = input<string | undefined>('100px');
    readonly width = input<string>();

    readonly filesChanged = output<File[]>();
    readonly fileExistsError = output<File>();
    readonly maxListSizeReachedError = output<number>();
    readonly fileTypeNotAllowedError = output<string | undefined>();

    faUpload: IconDefinition = Icons.faUpload;
    faFile: IconDefinition = Icons.faFile;
    faRemove: IconDefinition = Icons.faTrash;
    randomId: string = Math.floor(Math.random() * 16777215).toString(16);

    FILE_SIZE_CONVERTER = 1024;

    /**
     * Provides the current lang
     */
    getLocale() {
        return this.locale();
    }

    readonly effectiveFileListDisplay = computed(() => {
        return this.fileListDisplay();
    });

    readonly uploadedFilesSummeryTxt = computed(() => {
        return `${this.currentFiles().length} uploaded file(s)`;
    });

    readonly hasMaxSizeLimit = computed(() => {
        return this.maxSizeOfFiles() != null;
    });

    readonly maxSizeInMb = computed(() => {
        const maxSizeOfFiles = this.maxSizeOfFiles();
        if (maxSizeOfFiles == null) {
            return null;
        }

        return maxSizeOfFiles / 1000;
    });

    /**
     * Triggered if file changed in drop zone
     * @param files
     */
    onFileChange(fileList: File[]) {
        this.addFile(fileList);
    }

    /**
     * Triggered if file changed in drop zone
     * @param event
     */
    onInputFileChange(event: Event) {
        if (
            (event.target as HTMLInputElement).files &&
            (event.target as HTMLInputElement).files!.length
        ) {
            const fileList: FileList | null = (event.target as HTMLInputElement)
                .files;
            const files = Array.from(fileList as FileList);
            this.addFile(files);
        }
    }

    /**
     * Adds file to array
     * @param event
     */
    addFile(files: File[] | FileList): void {
        const fileArray = Array.from(files);

        for (const file of fileArray) {
            if (this.currentFiles().length >= this.fileArrayLength()) {
                break;
            }

            if (
                !this.fileExists(file) &&
                this.isAllowedFileType(file) &&
                !this.maxListSizeReached(file)
            ) {
                this.currentFiles.update((files) => [...files, file]);
                this.filesChanged.emit(this.currentFiles());
            }
        }
    }

    /**
     * Replaces file in array with last items
     * @param event
     */
    replaceFileWithLastItems(files: File[]): void {
        files.forEach((file: File) => {
            if (
                this.isAllowedFileType(file) &&
                !this.maxListSizeReached(file)
            ) {
                this.currentFiles.update((files) =>
                    files.map((item, index) =>
                        index === files.length - 1 ? file : item
                    )
                );
                this.filesChanged.emit(this.currentFiles());
            }
        });
    }

    /**
     * Gets a list of files from event
     * @param event
     * @returns
     */
    getFilesFromEvent(event: any): File[] {
        let files = [];
        if (event instanceof FileList) {
            files = Array.from(event as FileList);
        } else {
            files = event.target.files;
        }
        return files;
    }

    /**
     * Checks file type is allowed
     * @param file
     * @returns
     */
    isAllowedFileType(file: File): boolean {
        const type = file.name.split('.').pop();
        if (type && this.allowedExtension().includes(type)) {
            return true;
        } else {
            this.fileTypeNotAllowedError.emit(type);
            return false;
        }
    }

    /**
     * Checks if file exists in List
     * @param file
     * @returns
     */
    fileExists(file: File): boolean {
        if (this.currentFiles().some((f) => f.name === file.name)) {
            this.fileExistsError.emit(file);
            return true;
        } else {
            return false;
        }
    }

    /**
     * Checks if max size of list reached (with new files)
     * @param file
     * @returns
     */
    maxListSizeReached(file: File): boolean {
        const maxSizeOfFiles = this.maxSizeOfFiles();
        if (maxSizeOfFiles == null) {
            return false;
        }

        let kbSize = 0;
        // get size of all olf files
        this.currentFiles().forEach((f) => (kbSize = kbSize + f.size));

        // add size of new file
        kbSize = (kbSize + file.size) / this.FILE_SIZE_CONVERTER;

        if (kbSize <= maxSizeOfFiles) {
            return false;
        } else {
            this.maxListSizeReachedError.emit(kbSize);
            return true;
        }
    }

    /**
     * Removed file from array
     * @param f
     */
    removeFile(f: File) {
        this.currentFiles.set(
            this.currentFiles().filter(function (item) {
                return (
                    item.name !== f.name &&
                    item.lastModified !== f.lastModified &&
                    item.size !== f.size
                );
            })
        );
        this.filesChanged.emit(this.currentFiles());
    }
}

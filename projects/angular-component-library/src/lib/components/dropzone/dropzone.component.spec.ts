import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';
import { TestBed } from '@angular/core/testing';
import { TranslateService } from '@ngx-translate/core';
import { Subject } from 'rxjs';
import { DropzoneComponent } from './dropzone.component';

describe('DropzoneComponent with default change detection', () => {
    it('refreshes number formatting after a language event without manual change detection', async () => {
        registerLocaleData(localeDe, 'de');
        const languageChanges = new Subject<{ lang: string }>();
        TestBed.configureTestingModule({
            providers: [
                {
                    provide: TranslateService,
                    useValue: {
                        getCurrentLang: () => 'en',
                        onLangChange: languageChanges.asObservable()
                    }
                }
            ]
        });
        const fixture = TestBed.createComponent(DropzoneComponent);
        fixture.componentRef.setInput('files', [
            new File(['x'.repeat(1536)], 'locale.json')
        ]);
        fixture.autoDetectChanges();
        expect(fixture.nativeElement.textContent).toContain('1.50');

        languageChanges.next({ lang: 'de' });
        await fixture.whenStable();
        expect(fixture.nativeElement.textContent).toContain('1,50');
    });
});

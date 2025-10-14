import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private langMap: Record<string, string> = {
    en: 'en-US',
    es: 'es-MX',
    it: 'it-IT',
    fr: 'fr-FR',
    de: 'de-DE',
    pt: 'pt-BR',
    ja: 'ja-JP',
  };

  private currentLang$ = new BehaviorSubject<string>(
    localStorage.getItem('lang') || 'en'
  );

  get language$() {
    return this.currentLang$.asObservable();
  }

  get currentLang(): string {
    return this.currentLang$.getValue();
  }

  get tmdbLang(): string {
    return this.langMap[this.currentLang] || 'en-US';
  }

  setLanguage(lang: string) {
    localStorage.setItem('lang', lang);
    this.currentLang$.next(lang);
  }
}

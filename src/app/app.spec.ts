import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './app';
import { pages, routes } from './app.routes';

describe('Showcase routes', () => {
  beforeEach(() => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('reduced-motion') }));
    vi.stubGlobal('ResizeObserver', class {
      observe(): void {}
      disconnect(): void {}
    });
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  afterEach(() => vi.unstubAllGlobals());

  it('renders both themes for every navigation link and redirects the root', async () => {
    const fixture = TestBed.createComponent(App);
    const root = fixture.nativeElement as HTMLElement;
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    await fixture.whenStable();
    expect(router.url).toBe('/v-button');

    for (const page of pages) {
      await router.navigateByUrl('/' + page.path);
      await fixture.whenStable();
      expect(root.querySelector('.theme-preview:not(.dark) h1')).not.toBeNull();
      expect(root.querySelector('.theme-preview.dark h1')).not.toBeNull();
      expect(root.querySelector('nav [aria-current="page"]')?.textContent?.trim()).toBe(page.label);
    }
  });

  it('keeps the two theme previews independently interactive', async () => {
    const fixture = TestBed.createComponent(App);
    const root = fixture.nativeElement as HTMLElement;
    await TestBed.inject(Router).navigateByUrl('/v-button');
    await fixture.whenStable();

    const button = [...root.querySelectorAll('.theme-preview.dark button')].find((item) => item.textContent?.trim() === 'Save');
    (button as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(root.querySelector('.theme-preview:not(.dark) output')?.textContent?.trim()).toBe('No action yet');
    expect(root.querySelector('.theme-preview.dark output')?.textContent?.trim()).toBe('Saved');

    for (const gallery of root.querySelectorAll('[aria-label="Button surface and color gallery"]')) {
      expect(gallery.querySelectorAll('v-button')).toHaveLength(24);
    }
  });

  it('applies picker translations to controls already on screen', async () => {
    const fixture = TestBed.createComponent(App);
    const root = fixture.nativeElement as HTMLElement;
    await TestBed.inject(Router).navigateByUrl('/v-pickers');
    await fixture.whenStable();

    const picker = root.querySelector('v-color-picker input');
    expect(picker?.getAttribute('aria-label')).toBe('Custom color');
    root.querySelector<HTMLInputElement>('main input[type="checkbox"]')!.click();
    await fixture.whenStable();
    expect(picker?.getAttribute('aria-label')).toBe('Couleur personnalisée');
  });

  it('selects a format in the dialog and shows export feedback', async () => {
    const fixture = TestBed.createComponent(App);
    const root = fixture.nativeElement as HTMLElement;
    await TestBed.inject(Router).navigateByUrl('/v-modal');
    await fixture.whenStable();

    root.querySelector<HTMLButtonElement>('main v-button button')!.click();
    await fixture.whenStable();
    const dialog = root.querySelector('dialog');
    expect(dialog?.open).toBe(true);
    dialog?.querySelector('v-dropdown input')?.dispatchEvent(new Event('focus'));
    await fixture.whenStable();
    const formats = Array.from(dialog?.querySelectorAll<HTMLElement>('.dropdown-item') ?? []);
    formats.find((item) => item.textContent?.trim() === 'CSV')!.click();
    await fixture.whenStable();
    dialog?.querySelector<HTMLButtonElement>('[v-footer] v-button:last-child button')?.click();
    await fixture.whenStable();

    expect(root.querySelector('dialog')).toBeNull();
    expect(root.querySelector('v-toast')?.textContent).toContain('Export preview ready: CSV');
  });
});

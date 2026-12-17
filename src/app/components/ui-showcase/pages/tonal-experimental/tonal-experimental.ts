import { Component, effect, inject, Injectable, signal } from '@angular/core';
import { VButton } from '@ui-kit/components/v-button/v-button';
import { VSlider } from '@ui-kit/components/v-slider/v-slider';

const defaults = {
  level0Base: 2, level0Primary: 4,
  level1Base: 2, level1Primary: 5,
  level2Base: 2, level2Primary: 6,
  level3Base: 2, level3Primary: 7,
};

type SurfaceSettings = typeof defaults;
const storageKey = 'home-surface-levels';

@Component({
  selector: 'tonal-experimental',
  templateUrl: './tonal-experimental.html',
  imports: [VSlider, VButton],
})
export class TonalExperimental {
  private readonly levels = [0, 1, 2, 3] as const;
  protected readonly controls = this.levels.map((level) => ({
    level,
    weights: [
      { label: 'Base', key: `level${level}Base` as const },
      { label: 'Primary', key: `level${level}Primary` as const },
    ],
  }));
  protected readonly steps = Array.from({ length: 101 }, (_, index) => index);
  protected readonly settings = inject(TonalSettings).value;

  protected update(key: keyof SurfaceSettings, value: number): void {
    this.settings.update((settings) => ({ ...settings, [key]: value }));
  }

  protected reset(): void {
    this.settings.set(defaults);
  }

  protected background(level: (typeof this.levels)[number]): string {
    const settings = this.settings();
    const base = settings[`level${level}Base`];
    const primary = settings[`level${level}Primary`];
    if (base + primary === 0) return 'var(--showcase-tonal-base)';
    return `color-mix(in oklch, var(--showcase-tonal-base) ${base}%, var(--v-color-primary-new) ${primary}%)`;
  }
}

@Injectable({ providedIn: 'root' })
class TonalSettings {
  readonly value = signal(this.readSettings());

  constructor() {
    effect(() => {
      const settings = this.value();
      try {
        localStorage.setItem(storageKey, JSON.stringify(settings));
      } catch {
        // The tuner still works when browser storage is unavailable.
      }
    });
  }

  private readSettings(): SurfaceSettings {
    const settings = { ...defaults };
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}') as Partial<SurfaceSettings> | null;
      for (const key of Object.keys(defaults) as (keyof SurfaceSettings)[]) {
        const value = Number(saved?.[key]);
        if (Number.isFinite(value)) settings[key] = Math.round(Math.max(0, Math.min(100, value)));
      }
    } catch {
      return settings;
    }
    return settings;
  }
}

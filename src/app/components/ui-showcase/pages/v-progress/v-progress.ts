import { Component, signal } from '@angular/core';
import { VProgress } from '@ui-kit/components/v-progress/v-progress';
import { VSlider } from '@ui-kit/components/v-slider/v-slider';
import { RollingNumberMode } from '@ui-kit/components/v-rolling-number/rolling-number-engine';
import { VRollingNumber } from '@ui-kit/components/v-rolling-number/v-rolling-number';
import { VToggle } from '@ui-kit/components/v-toggle/v-toggle';
import { UiProgressIcon } from '@ui-kit/progress-icon/progress-icon.component';

@Component({
  selector: 'v-progress-page',
  templateUrl: './v-progress.html',
  imports: [VProgress, VSlider, VRollingNumber, VToggle, UiProgressIcon],
})
export class VProgressPage {
  protected readonly steps = Array.from({ length: 101 }, (_, index) => index);
  protected readonly progress = signal(42);
  protected readonly modes = [
    { id: 'rolling', label: 'Roll' },
    { id: 'morph', label: 'Morph' },
    { id: 'swap', label: 'Swap' },
  ];
  protected readonly mode = signal<RollingNumberMode>('rolling');

  protected selectMode(selection: string[]): void {
    const mode = selection[0];
    if (mode === 'rolling' || mode === 'morph' || mode === 'swap') this.mode.set(mode);
  }
}

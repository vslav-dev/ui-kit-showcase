import { ProgressBarStyle } from '@ui-kit/components/types';
import { Component, signal } from '@angular/core';
import { VSlider, VSliderRangeValue } from '@ui-kit/components/v-slider/v-slider';
import { VCheckbox } from '@ui-kit/components/v-checkbox/v-checkbox';

@Component({
  selector: 'v-slider-page',
  templateUrl: './v-slider.html',
  imports: [VSlider, VCheckbox],
})
export class VSliderPage {
  protected readonly steps = Array.from({ length: 21 }, (_, index) => index * 5);
  protected readonly dates = Array.from({ length: 8 }, (_, index) => Date.UTC(2026, 0, 5 + index * 7));
  protected readonly volume = signal(35);
  protected readonly temperature = signal<VSliderRangeValue>([-5, 20]);
  protected readonly period = signal<VSliderRangeValue>([this.dates[1], this.dates[5]]);
  protected readonly locked = signal(false);
  private readonly dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });

  protected formatDate(date: number): string {
    return this.dateFormat.format(date);
  }

  protected readonly ProgressBarStyle = ProgressBarStyle;
  protected readonly singleValue = signal(35);
  protected readonly rangeValue = signal<[number, number]>([20, 80]);
}

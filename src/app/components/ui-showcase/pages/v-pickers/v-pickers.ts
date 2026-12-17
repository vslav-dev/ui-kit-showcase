import { Component, computed, inject, signal } from '@angular/core';
import { VColorPicker } from '@ui-kit/components/v-color-picker/v-color-picker';
import { VDateWheelInput } from '@ui-kit/components/v-date-wheel-input/v-date-wheel-input';
import { VWheelInput, WheelInputSegment } from '@ui-kit/components/v-wheel-input/v-wheel-input';
import { VWheelSelect } from '@ui-kit/components/v-wheel-select/v-wheel-select';
import { VCheckbox } from '@ui-kit/components/v-checkbox/v-checkbox';
import { V_TEXTS, V_TEXTS_EN, VTexts } from '@ui-kit/texts';

@Component({
  selector: 'v-pickers-page',
  templateUrl: './v-pickers.html',
  imports: [VColorPicker, VDateWheelInput, VWheelInput, VWheelSelect, VCheckbox],
  providers: [{ provide: V_TEXTS, useFactory: () => inject(VPickersPage).kitTexts }],
})
export class VPickersPage {
  protected readonly french = signal(false);
  public readonly kitTexts = computed<VTexts>(() => this.french() ? {
    noItemsFound: 'Aucun résultat',
    invalidOption: 'Sélectionnez une option de la liste',
    requiredField: 'Champ obligatoire',
    invalidValue: 'Valeur invalide',
    customColor: 'Couleur personnalisée',
    clearSelection: 'Effacer',
    monthsShort: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
  } : V_TEXTS_EN);
  protected readonly colors = ['#5664b7', '#0f766e', '#be123c', '#b45309'];
  protected readonly color = signal<string | null>(this.colors[0]);
  protected readonly date = signal('');
  protected readonly time = signal<Record<string, string>>({ hour: '09', minute: '30' });
  protected readonly zone = signal('UTC');
  protected readonly zones = [
    { value: 'UTC−05', label: 'UTC−05' },
    { value: 'UTC', label: 'UTC' },
    { value: 'UTC+01', label: 'UTC+01' },
    { value: 'UTC+04', label: 'UTC+04' },
  ];
  protected readonly timeSegments: WheelInputSegment[] = [
    { id: 'hour', separatorAfter: ':', getItems: () => this.wheelOptions(24, 1) },
    { id: 'minute', getItems: () => this.wheelOptions(12, 5) },
  ];

  private wheelOptions(count: number, step: number) {
    return Array.from({ length: count }, (_, index) => {
      const value = String(index * step).padStart(2, '0');
      return { value, label: value };
    });
  }


  protected readonly monochrome = ['#171717', '#525252', '#a3a3a3', '#e5e5e5'];
  protected readonly hours = Array.from({ length: 10 }, (_, index) => {
    const hour = String(index + 8).padStart(2, '0');
    return { value: hour, label: hour + ':00' };
  });
}

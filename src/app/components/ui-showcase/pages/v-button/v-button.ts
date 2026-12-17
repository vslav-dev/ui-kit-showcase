import { Component, signal } from '@angular/core';
import { ButtonSurface, VButton } from '@ui-kit/components/v-button/v-button';
import { VButtonGroup } from '@ui-kit/components/v-button-group/v-button-group';
import { VIcon, IconName } from '@ui-kit/components/v-icon/v-icon';
import { VTooltip } from '@ui-kit/components/v-tooltip/v-tooltip';
import { VCheckbox } from '@ui-kit/components/v-checkbox/v-checkbox';

@Component({
  selector: 'v-button-page',
  templateUrl: './v-button.html',
  imports: [VButton, VButtonGroup, VIcon, VTooltip, VCheckbox],
})
export class VButtonPage {
  protected readonly Icon = IconName;
  protected readonly locked = signal(false);
  protected readonly action = signal('No action yet');


  protected readonly disabled = signal(false);
  protected readonly surfaces = [
    { name: 'Default', value: ButtonSurface.Default },
    { name: 'Flat', value: ButtonSurface.Flat },
    { name: 'Raised', value: ButtonSurface.Raised },
    { name: 'Inset', value: ButtonSurface.Inset },
    { name: 'Link', value: ButtonSurface.Link },
    { name: 'Hover', value: ButtonSurface.Hover },
  ];
  protected readonly roles = [
    { name: 'Neutral', class: '' },
    { name: 'Primary', class: 'v-primary' },
    { name: 'Accent', class: 'v-accent' },
    { name: 'Danger', class: 'v-danger' },
  ];
}

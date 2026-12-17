import { Component, signal } from '@angular/core';
import { VCheckbox } from '@ui-kit/components/v-checkbox/v-checkbox';

@Component({
  selector: 'v-checkbox-page',
  templateUrl: './v-checkbox.html',
  imports: [VCheckbox],
})
export class VCheckboxPage {
  protected readonly notifications = signal(true);
  protected readonly digest = signal(true);

  protected readonly basicChecked = signal(true);
  protected readonly basicUnchecked = signal(false);
  protected readonly switchOn = signal(true);
  protected readonly switchOff = signal(false);
}

import { Component, signal } from '@angular/core';
import { VExpand } from '@ui-kit/components/v-expand/v-expand';
import { VAccordion } from '@ui-kit/components/v-expand/v-accordion';
import { VCheckbox } from '@ui-kit/components/v-checkbox/v-checkbox';

@Component({
  selector: 'v-expand-page',
  templateUrl: './v-expand.html',
  imports: [VExpand, VAccordion, VCheckbox],
})
export class VExpandPage {
  protected readonly expanded = signal(true);
  protected readonly multiple = signal(false);
}

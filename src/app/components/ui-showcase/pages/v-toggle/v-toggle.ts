import { Component, signal } from '@angular/core';
import { VToggle, VToggleItem } from '@ui-kit/components/v-toggle/v-toggle';
import { VCheckbox } from '@ui-kit/components/v-checkbox/v-checkbox';

import { FlipAnimateDirective } from '@ui-kit/directives/flip-animate.directive';

@Component({
  selector: 'v-toggle-page',
  templateUrl: './v-toggle.html',
  imports: [VToggle, VCheckbox, FlipAnimateDirective],
})
export class VTogglePage {
  protected readonly layouts: VToggleItem[] = [
    { id: 'List', label: 'List' },
    { id: 'Grid', label: 'Grid' },
    { id: 'Board', label: 'Board', isDisabled: true },
  ];
  protected readonly filters: VToggleItem[] = [
    { id: 'Draft', label: 'Draft' },
    { id: 'Published', label: 'Published' },
    { id: 'Archived', label: 'Archived' },
  ];
  protected readonly layout = signal(['List']);
  protected readonly activeFilters = signal(['Draft', 'Published']);
  protected readonly teamFilters = signal<string[]>(['design', 'qa']);
  protected readonly locked = signal(false);

  protected readonly transactionOptions: VToggleItem[] = [
    { id: 'income', label: 'Income' },
    { id: 'expense', label: 'Expense' },
    { id: 'transfer', label: 'Transfer' },
  ];

  protected readonly sizeOptions: VToggleItem[] = [
    { id: 's', label: 'Small' },
    { id: 'm', label: 'Medium' },
    { id: 'l', label: 'Large' },
  ];

  protected readonly viewOptions: VToggleItem[] = [
    { id: 'list', label: 'List' },
    { id: 'grid', label: 'Grid' },
    { id: 'board', label: 'Board', isDisabled: true },
  ];

  protected readonly filterOptions: VToggleItem[] = [
    { id: 'design', label: 'Design' },
    { id: 'dev', label: 'Dev' },
    { id: 'qa', label: 'QA' },
    { id: 'pm', label: 'PM' },
  ];

  protected readonly singleSelection = signal<string[]>(['m']);
  protected readonly transactionSelection = signal<string[]>(['income']);
  protected readonly viewSelection = signal<string[]>(['grid']);
  protected readonly disabledSelection = signal<string[]>(['s']);
}

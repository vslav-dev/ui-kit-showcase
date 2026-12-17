import { Component, computed, signal } from '@angular/core';
import { VDropdown, DropdownItem } from '@ui-kit/components/v-dropdown/v-dropdown';
import { VChipSelect } from '@ui-kit/components/v-chip-select/v-chip-select';
import { VChip } from '@ui-kit/components/v-chip/v-chip';
import { VCheckbox } from '@ui-kit/components/v-checkbox/v-checkbox';
import { IconName } from '@ui-kit/components/v-icon/v-icon';

@Component({
  selector: 'v-dropdown-page',
  templateUrl: './v-dropdown.html',
  imports: [VDropdown, VChipSelect, VChip, VCheckbox],
})
export class VDropdownPage {
  protected readonly documents: DropdownItem[] = [
    { value: 'report', label: 'Reports', rightLabel: 'PDF', iconName: IconName.Article },
    { value: 'photo', label: 'Photos', rightLabel: 'PNG', iconName: IconName.PhotoCamera },
    { value: 'archive', label: 'Archives', rightLabel: 'ZIP', iconName: IconName.Archive },
    { value: 'spreadsheet', label: 'Spreadsheets', rightLabel: 'CSV', iconName: IconName.BarChart },
  ];
  protected readonly sortOptions = [
    { value: 'recent', label: 'Recently updated' },
    { value: 'name', label: 'Name' },
  ];
  protected readonly query = signal<string | null>('');
  protected readonly sort = signal<string | null>('recent');
  protected readonly selected = computed(() => this.documents.find((item) => item.value === this.query()));
  protected readonly fileType = signal<string | null>(null);
  protected readonly wrap = signal(false);

  protected clearDocument(): void {
    this.query.set('');
  }
}

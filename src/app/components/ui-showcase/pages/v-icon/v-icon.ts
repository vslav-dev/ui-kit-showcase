import { Component, computed, signal } from '@angular/core';
import { VIcon, IconName } from '@ui-kit/components/v-icon/v-icon';

@Component({
  selector: 'v-icon-page',
  templateUrl: './v-icon.html',
  imports: [VIcon],
})
export class VIconPage {
  protected readonly search = signal('');
  protected readonly size = signal(6);
  protected readonly color = signal('#5664b7');
  protected readonly status = signal('');
  protected readonly icons = computed(() => {
    const query = this.search().trim().toLowerCase();
    return Object.entries(IconName)
      .map(([name, value]) => ({ name, value }))
      .filter(({ name, value }) => name.toLowerCase().includes(query) || value.includes(query));
  });

  protected async copy(name: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(name);
      this.status.set(`Copied ${name}`);
    } catch {
      this.status.set(`Could not copy ${name}`);
    }
  }

  protected readonly Icon = IconName;
}

import { Component, signal } from '@angular/core';
import { VCard } from '@ui-kit/components/v-card/v-card';
import { VButton } from '@ui-kit/components/v-button/v-button';
import { VIcon, IconName } from '@ui-kit/components/v-icon/v-icon';

@Component({
  selector: 'v-card-page',
  templateUrl: './v-card.html',
  imports: [VCard, VButton, VIcon],
})
export class VCardPage {
  protected readonly folders = [
    { name: 'Working files', icon: IconName.Article, radius: 4, image: null },
    { name: 'Archives', icon: IconName.Archive, radius: 1, image: 'ui-kit-assets/icons/archive.svg' },
  ] as const;
  protected readonly selected = signal<string>(this.folders[0].name);
}

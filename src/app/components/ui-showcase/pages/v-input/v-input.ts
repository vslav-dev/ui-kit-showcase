import { Component, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';
import { VInput, VInputAutoSubmitResult } from '@ui-kit/components/v-input/v-input';
import { VIcon, IconName } from '@ui-kit/components/v-icon/v-icon';
import { VCheckbox } from '@ui-kit/components/v-checkbox/v-checkbox';

@Component({
  selector: 'v-input-page',
  templateUrl: './v-input.html',
  imports: [FormField, VInput, VIcon, VCheckbox],
})
export class VInputPage {
  protected readonly Icon = IconName;
  private readonly data = signal({ email: '' });
  protected readonly profile = form(this.data, (path) => {
    required(path.email, { message: 'Enter an email address' });
    email(path.email, { message: 'Enter a valid email address' });
  });
  protected readonly result = signal<VInputAutoSubmitResult | null>(null);
  protected readonly savedEmail = signal('');
  protected readonly notes = signal('These notes can be locked.');
  protected readonly locked = signal(false);

  protected save(value: string | number | null): void {
    if (typeof value !== 'string' || this.profile.email().invalid()) return;
    this.savedEmail.set(value);
    this.result.set(VInputAutoSubmitResult.Success);
  }
}

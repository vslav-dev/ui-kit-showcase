import { Component, signal } from '@angular/core';
import { VModal } from '@ui-kit/components/v-modal/v-modal';
import { VButton } from '@ui-kit/components/v-button/v-button';
import { VDropdown } from '@ui-kit/components/v-dropdown/v-dropdown';
import { VCheckbox } from '@ui-kit/components/v-checkbox/v-checkbox';
import { VToast, VToastType } from '@ui-kit/components/v-toast/v-toast';

@Component({
  selector: 'v-modal-page',
  templateUrl: './v-modal.html',
  imports: [VModal, VButton, VDropdown, VCheckbox, VToast],
})
export class VModalPage {
  protected readonly open = signal(false);
  protected readonly dimmed = signal(true);
  protected readonly longContent = signal(false);
  protected readonly formats = [
    { value: 'pdf', label: 'PDF' },
    { value: 'csv', label: 'CSV' },
  ];
  protected readonly format = signal<string | null>('pdf');
  protected readonly reportRows = Array.from({ length: 45 }, (_, index) => index + 1);
  protected readonly toastTypes: VToastType[] = ['info', 'success', 'warning', 'error'];
  protected readonly toastType = signal<VToastType>('info');
  protected readonly pending = signal(false);
  protected readonly toastMessage = signal('');

  protected exportReport(): void {
    this.open.set(false);
    this.pending.set(false);
    this.toastType.set('success');
    this.toastMessage.set(`Export preview ready: ${this.format()?.toUpperCase()}`);
  }


  protected readonly dialogExamples = [
    { title: 'Compact notice', width: 'min(100vw, 18rem)', radius: 4, dimmed: true,
      message: 'The document already has the latest changes.', action: 'Got it', buttonClass: 'v-flat v-primary' },
    { title: 'Wide review', width: 'min(100vw, 48rem)', radius: 2, dimmed: false,
      message: 'Review the details while keeping the page visible behind the dialog.', action: 'Approve', buttonClass: 'v-raised v-accent' },
    { title: 'Delete confirmation', width: 'min(100vw, 26rem)', radius: 0, dimmed: true,
      message: 'The selected document will be removed from this collection.', action: 'Delete', buttonClass: 'v-raised v-danger' },
  ] as const;
  protected readonly example = signal<(typeof this.dialogExamples)[number] | null>(null);

  protected confirmExample(item: (typeof this.dialogExamples)[number]): void {
    this.example.set(null);
    this.pending.set(false);
    this.toastType.set(item.action === 'Delete' ? 'warning' : 'success');
    this.toastMessage.set(item.title + ' confirmed');
  }
}

// jsdom lacks browser top-layer APIs and range geometry.
HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement): void {
  this.open = true;
};

HTMLElement.prototype.showPopover ??= function (this: HTMLElement): void {
  this.setAttribute('data-popover-open', '');
};

HTMLElement.prototype.hidePopover ??= function (this: HTMLElement): void {
  this.removeAttribute('data-popover-open');
};

Range.prototype.getBoundingClientRect ??= function (): DOMRect {
  return new DOMRect();
};

Element.prototype.getAnimations ??= function (): Animation[] {
  return [];
};

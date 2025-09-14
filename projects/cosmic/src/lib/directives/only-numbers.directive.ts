import { Directive, HostListener, Input } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[libOnlyNumbers]',
})
export class OnlyNumbersDirective {
  @Input() libOnlyNumbers?: boolean = false;
  constructor(private ngControl: NgControl) {}
  @HostListener('input', ['$event'])
  onInput(event: InputEvent) {
    if (!this.libOnlyNumbers) return;
    const input = event.target as HTMLInputElement;
    const sanitized = input.value.replace(/[^0-9]/g, '');
    console.log(sanitized, input.value);
    if (sanitized !== input.value) {
      this.ngControl.control?.setValue(sanitized);
    }
  }
  @HostListener('keypress', ['$event'])
  onKeyPress(event: KeyboardEvent): void {
    if (!this.libOnlyNumbers) return;
    const allowedKeys = new RegExp('/^[0-9]$/');
    console.log(event.key);
    if (allowedKeys.test(event.key)) {
      event.preventDefault();
    }
  }
}

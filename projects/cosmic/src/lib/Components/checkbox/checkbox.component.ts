import {
  Component,
  Input,
  forwardRef,
  Optional,
  Self,
  OnInit,
} from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
  NgControl,
  AbstractControl,
} from '@angular/forms';

@Component({
  selector: 'lib-checkbox',
  template: `
    <label [for]="id">
      <input
        type="checkbox"
        [id]="id"
        [checked]="value"
        [disabled]="disabled"
        (change)="toggleCheckbox($event)"
      />
      {{ label }}<span *ngIf="isRequired">*</span>
    </label>
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CheckboxComponent),
      multi: true,
    },
  ],
})
export class CheckboxComponent implements ControlValueAccessor, OnInit {
  @Input() label?: string = '';
  @Input() id: string = crypto.randomUUID();
  @Input() required = false; // Optional explicit required input

  value = false;
  disabled = false;
  private control: AbstractControl | null = null;

  constructor(@Optional() @Self() public ngControl: NgControl) {
    if (this.ngControl) {
      this.ngControl.valueAccessor = this;
    }
  }

  ngOnInit(): void {
    this.control = this.ngControl?.control || null;
  }

  get isRequired(): boolean {
    // First check explicit input
    if (this.required) return true;

    // Then check validators
    if (!this.control || !this.control.validator) return false;

    const validation = this.control.validator({} as AbstractControl);
    return !!validation?.['required'];
  }

  // ... rest of your ControlValueAccessor methods remain the same ...
  onChange = (val: boolean) => {};
  onTouched = () => {};

  toggleCheckbox(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.value = checked;
    this.onChange(checked);
    this.onTouched();
  }

  writeValue(val: boolean): void {
    this.value = !!val;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}

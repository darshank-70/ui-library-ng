import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  forwardRef,
  Input,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { RadioOption } from 'projects/cosmic/src/lib/Components/radio/radio-option.types';

@Component({
  selector: 'lib-radio',
  templateUrl: './radio.component.html',
  styleUrls: ['./radio.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RadioComponent),
      multi: true,
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RadioComponent implements ControlValueAccessor {
  @Input() options: RadioOption[] = [];
  @Input() label?: string;
  value: string | number | boolean | null = null;
  isDisabled: boolean = false;

  private onChange = (val: any) => {};
  private onTouched = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  selectValue(val: string | boolean | number) {
    if (this.isDisabled) return;
    console.log(val);
    this.value = val;
    this.onChange(val);
    this.onTouched();
  }
  isSelected(val: any): boolean {
    console.log('Comparing:', this.value, val, this.value === val);
    return this.value === val;
  }

  writeValue(val: any): void {
    this.value = val;
    this.cdr.markForCheck();
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  setDisabledState?(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }
}

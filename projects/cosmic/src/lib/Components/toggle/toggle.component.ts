import {
  Component,
  EventEmitter,
  forwardRef,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'lib-toggle',
  templateUrl: './toggle.component.html',
  styleUrls: ['./toggle.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ToggleComponent),
      multi: true,
    },
  ],
})
export class ToggleComponent implements OnInit, ControlValueAccessor {
  @Input() labelOn?: string = 'On';
  @Input() labelOff?: string = 'Off';
  // @Input() checked: boolean = false;
  // @Input() disabled: boolean = false;
  @Input() control?: any;
  private toggleSubscription?: any;

  @Output() onToggle: EventEmitter<any> = new EventEmitter<boolean>();
  private onChange = (_: any) => {};
  private onTouched = () => {};
  ngOnInit(): void {
    if (!this.control) throw new Error('control is required for Toggle');
    this.control.valueChanges.subscribe(() => {
      this.onChange(this.value);
    });
  }

  toggle() {
    if (this.control?.disabled) return;
    this.value = !this.value;
  }
  get value() {
    return this.control?.value;
  }

  set value(val: boolean) {
    this.control?.setValue(val);
  }
  writeValue(val: any): void {
    this.value = val;
    this.onChange(val);
    this.onToggle.emit(val);
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    isDisabled ? this.control?.disable() : this.control?.enable();
  }
  ngOnDestroy(): void {
    this.toggleSubscription.unsubscribe();
  }
}

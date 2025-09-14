import { animate, style, transition, trigger } from '@angular/animations';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';

@Component({
  selector: 'lib-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [
    trigger('shakeTrigger', [
      transition(':enter', [
        animate('0.3s', style({ transform: 'translateX(0)' })),
        animate('0.05s', style({ transform: 'translateX(-4px)' })),
        animate('0.05s', style({ transform: 'translateX(4px)' })),
        animate('0.05s', style({ transform: 'translateX(-4px)' })),
        animate('0.05s', style({ transform: 'translateX(4px)' })),
        animate('0.05s', style({ transform: 'translateX(0)' })),
      ]),
    ]),
  ],
})
export class InputComponent implements OnInit, OnChanges {
  @Input() label?: string;
  @Input() placeholder?: string;
  @Input() control!: any; ///later need to change
  @Input() suffixIcon?: string;
  @Input() infoText?: string;
  @Input() errorText?: string;
  @Input() disabled: boolean = false;
  @Input() readonly: boolean = false;
  @Output() suffixClick = new EventEmitter<MouseEvent>();
  @Output() onFocus = new EventEmitter<FocusEvent>();
  @Output() onBlur = new EventEmitter<FocusEvent>();
  //Directives custom:
  @Input() onlyNumbers?: boolean = false;
  isFocused = false;
  constructor(private cdr: ChangeDetectorRef) {}
  ngOnInit(): void {
    if (!this.control) throw new Error('control is required for Input Field');
    if (this.control.value) this.isFocused = true;
  }
  ngOnChanges(changes: SimpleChanges): void {
    //Called before any other lifecycle hook. Use it to inject dependencies, but avoid any serious work here.
    //Add '${implements OnChanges}' to the class.
    if (!this.control) return;
    this.control.valueChanges.subscribe(() => {
      console.log(this.control.value, 'INternal control value changes');
      if (this.control.value) this.isFocused = true;
      this.cdr.detectChanges();
    });
    if (this.disabled && !this.control.disabled) {
      this.control.disable({ emitEvent: false });
    } else if (!this.disabled && this.control.disabled) {
      this.control.enable({ emitEvent: false });
    }
  }
  get showFloatingLabel() {
    console.log(!!this.control?.value, this.isFocused, 'INTERNAL');
    return this.isFocused || !!this.control?.value;
  }
  get shouldShowErrorText() {
    this.errorText = '';
    const hasErrors =
      this.control?.invalid && (this.control?.dirty || this.control?.touched);
    if (hasErrors) {
      this.errorText = this.control.errors?.['required']
        ? 'This field is required'
        : this.errorText;
      return hasErrors;
    }
    return false;
  }
  get isRequired(): boolean {
    const validator = this.control?.validator?.({} as any);
    return validator?.['required'] === true;
  }
  handleSuffixIconClick(event: MouseEvent): void {
    this.suffixClick.emit(event);
  }

  handleOnFocus(event: FocusEvent): void {
    this.isFocused = true;
    this.onFocus.emit(event);
  }

  handleOnBlur(event: FocusEvent): void {
    this.isFocused = false;
    this.onBlur.emit(event);
  }
}

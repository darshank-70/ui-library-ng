import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { hasRequiredValidator } from 'projects/cosmic/src/lib/shared/Utils/hasRequiredValidator.util';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropdownComponent implements OnInit, OnChanges {
  @Input() options: any[] = [];
  @Input() bindLabelKey = 'label';
  @Input() bindValueKey = 'value';
  @Input() control!: any;
  @Input() searchable = false;
  @Input() readonly = false;
  @Input() required = false;
  @ViewChild('dropDownContainer')
  dropDownContainer!: ElementRef<HTMLDivElement>;

  filteredOptions: any[] = [];
  isOpened = false;

  interalInputControl: FormControl = new FormControl('');
  private skipNextEmit = false;
  private controlSub: Subscription | null = null;
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!this.dropDownContainer.nativeElement.contains(target))
      this.isOpened = false;
  }
  ngOnInit(): void {
    this.filteredOptions = [...this.options];
    this.setInputDisplayFromControlValue();

    if (this.control) {
      if (hasRequiredValidator(this.control))
        this.interalInputControl.setValidators(this.control.validator);
      this.controlSub = this.control.valueChanges.subscribe((val: any) => {
        console.log(val, 'val');
        if (this.skipNextEmit) {
          this.skipNextEmit = false;
          return;
        }
        this.setInputDisplayFromControlValue();
      });
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes, 'changes');
    if (changes['options'] && changes['options'].currentValue) {
      this.filteredOptions = [...changes['options'].currentValue];
    }

    if (changes['control'] && this.control?.value != null) {
      this.setInputDisplayFromControlValue();
    }
  }

  get displayValue(): string {
    const selected = this.options.find(
      (opt) => opt[this.bindValueKey] === this.control?.value
    );
    return selected ? selected[this.bindLabelKey] : '';
  }

  private setInputDisplayFromControlValue(): void {
    const selected = this.options.find(
      (opt) => opt[this.bindValueKey] === Number(this.control?.value)
    );

    if (selected) {
      this.interalInputControl.setValue(selected[this.bindLabelKey], {
        emitEvent: true,
      });
      this.skipNextEmit = true;
    } else {
      this.interalInputControl.setValue('', { emitEvent: false });
    }
  }

  handleDefaultSelect(): void {
    this.control.reset();
    this.interalInputControl.reset();
    this.control.markAsPristine();
    this.isOpened = false;
  }

  onSearch(event: Event): void {
    const query = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.filteredOptions = this.options.filter((option) =>
      option[this.bindLabelKey].toLowerCase().includes(query)
    );
  }

  onSelect(option: any, event?: Event): void {
    event?.preventDefault();
    event?.stopPropagation();

    this.control.setValue(option[this.bindValueKey]);
    this.interalInputControl.setValue(option[this.bindLabelKey], {
      emitEvent: false,
    });
    this.isOpened = false;
  }

  onInputFocus(): void {
    this.isOpened = true;
  }

  onInputBlur(): void {
    this.isOpened = false;
  }
  ngOnDestroy(): void {
    this.controlSub?.unsubscribe();
  }
}

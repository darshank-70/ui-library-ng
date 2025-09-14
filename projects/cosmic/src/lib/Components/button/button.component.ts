import {
  AfterContentInit,
  Component,
  ContentChild,
  EventEmitter,
  Input,
  OnInit,
  Output,
  SimpleChanges,
  TemplateRef,
} from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'lib-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
})
export class ButtonComponent implements OnInit, AfterContentInit {
  @Input() label?: string;
  @Input() variant: 'filled' | 'outlined' | 'danger' | 'transparent' = 'filled';
  @Input() shape: 'rounded-edge' | 'ellipse' = 'rounded-edge';
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
  @Input() loading: boolean = false;
  @Input() prefixIcon?: string;
  @Input() suffixIcon?: string;
  @Input() iconOnly: boolean = false;
  @Input() disabled: boolean = false;
  @Input() control: FormControl | undefined;

  @Output() onClick = new EventEmitter<MouseEvent>();
  @ContentChild(TemplateRef) projectedContent?: TemplateRef<any>;
  hasProjectedContent = false;
  constructor() {}
  ngOnInit(): void {}
  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes);
    if (changes['loading']) {
      this.disabled = this.loading;
    } else {
      this.disabled = false;
    }
  }
  get isDisabled(): boolean {
    return this.disabled && !this.loading;
  }
  ngAfterContentInit(): void {
    console.log(this.projectedContent);
    this.hasProjectedContent = !!this.projectedContent;
  }
  handleClick(event: MouseEvent) {
    if (this.loading || this.isDisabled) return;
    this.onClick.emit(event);
  }
}

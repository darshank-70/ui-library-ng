import {
  Component,
  EventEmitter,
  HostBinding,
  Input,
  Output,
} from '@angular/core';

@Component({
  selector: 'lib-expansion-panel',
  templateUrl: './expansion-panel.component.html',
  styleUrls: ['./expansion-panel.component.scss'],
})
export class ExpansionPanelComponent {
  @Input() header?: string;
  @Input() expanded: boolean = false;
  @Input() disabled?: boolean = false;

  @Output() onExpansionChange = new EventEmitter<boolean>();

  ngOnInit(): void {}
  toggleExpansion() {
    if (this.disabled) return;
    this.expanded = !this.expanded;
    this.onExpansionChange.emit(this.expanded);
  }
  @HostBinding('class.expanded')
  get isExpanded() {
    return this.expanded;
  }
  @HostBinding('class.disabled')
  get isDisabled() {
    return this.disabled;
  }
}

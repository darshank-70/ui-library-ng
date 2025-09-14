import { Component, Input, TemplateRef } from '@angular/core';

@Component({
  selector: 'lib-tooltip',
  templateUrl: './tooltip.component.html',
  styleUrls: ['./tooltip.component.scss'],
})
export class TooltipComponent {
  @Input() content: string | TemplateRef<any> | undefined;
  @Input() position: 'top' | 'right' | 'bottom' | 'left' = 'top';
  @Input() delay: number = 100;
  @Input() theme: 'dark' | 'light' = 'dark';
  @Input() customTrigger: TemplateRef<any> | undefined;
  @Input() tooltipWidth?: string;
  @Input() tooltipHeight?: string;

  customTemplate!: TemplateRef<any>;
  isVisible = false;
  hideTimeout: any;
  showTimeout: any;
  isTemplateRef(value: unknown): value is TemplateRef<unknown> {
    return value instanceof TemplateRef;
  }

  showTooltip() {
    clearTimeout(this.hideTimeout);
    this.showTimeout = setTimeout(() => (this.isVisible = true), this.delay);
  }
  hideToolTip() {
    clearTimeout(this.showTimeout);
    this.hideTimeout = setTimeout(() => (this.isVisible = false), this.delay);
  }
}

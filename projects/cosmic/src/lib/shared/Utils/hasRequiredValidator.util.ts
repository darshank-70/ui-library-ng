import { AbstractControl } from '@angular/forms';

export function hasRequiredValidator(control: AbstractControl) {
  if (control?.validator) {
    const validation = control.validator({} as AbstractControl);
    return validation && validation['required'] != undefined;
  }
  return false;
}

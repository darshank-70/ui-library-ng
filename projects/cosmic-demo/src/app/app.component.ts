import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'cosmic-demo';

  countries = [
    { id: 33, name: 'India' },
    { id: 44, name: 'USA' },
    { id: 55, name: 'UK' },
    { id: 1, name: 'Ireland' },
    { id: 12, name: 'Indonesia' },
    { id: 13, name: 'Malaysia' },
    { id: 290, name: 'Kenya' },
    { id: 987, name: 'UK patch' },
  ];

  radioOptions = [
    { value: true, label: 'Yes' },
    { value: false, label: 'No' },
  ];
  submitLoading = false;
  appForm: any;
  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.appForm = this.formBuilder.group({
      inputControl: [''],
      checkboxControl: [false, Validators.required],
      toggle: [false],
      countryId: ['', Validators.required],
      radioControl: [false, Validators.required],
    });
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.appForm.get('inputControl')?.setValidators(Validators.required);
    setTimeout(() => {
      this.appForm.get('inputControl')?.patchValue('Patch Value');
      this.appForm.get('checkboxControl')?.patchValue(true);
      // this.appForm.get('toggle')?.disable();
      this.appForm.get('toggle')?.patchValue(true);
      this.appForm.get('countryId')?.patchValue('1');
    }, 5000);
  }
  checkBoxChange() {}
  submit(event: MouseEvent) {
    this.submitLoading = true;
    setTimeout(() => (this.submitLoading = false), 2000);
  }
  toggleTheme(event: MouseEvent) {
    console.log(event);
    if (document.body.classList.contains('dark-theme'))
      document.body.classList.remove('dark-theme');
    else document.body.classList.add('dark-theme');
  }
  onToggle(event: any) {
    console.log(event);
  }
}

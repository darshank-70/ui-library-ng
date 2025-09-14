import { NgModule } from '@angular/core';
import { CosmicComponent } from './cosmic.component';
import { InputComponent } from './Components/input/input.component';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { OnlyNumbersDirective } from './directives/only-numbers.directive';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CheckboxComponent } from './Components/checkbox/checkbox.component';
import { ButtonComponent } from './Components/button/button.component';
import { ToggleComponent } from './Components/toggle/toggle.component';
import { TooltipComponent } from './Components/tooltip/tooltip.component';
import { DropdownComponent } from './Components/dropdown/dropdown.component';
import { RadioComponent } from './Components/radio/radio.component';
import { ExpansionPanelComponent } from './Components/expansion-panel/expansion-panel.component';
import { SnackBarComponent } from './Components/snack-bar/snack-bar.component';
import {OverlayModule} from '@angular/cdk/overlay';
@NgModule({
  declarations: [
    CosmicComponent,
    InputComponent,
    OnlyNumbersDirective,
    CheckboxComponent,
    ButtonComponent,
    ToggleComponent,
    TooltipComponent,
    DropdownComponent,
    RadioComponent,
    ExpansionPanelComponent,
    SnackBarComponent,
    
  ],
  imports: [ReactiveFormsModule, CommonModule, BrowserAnimationsModule,OverlayModule,
    

   ], //to use the [formcontrol] input directive in <input>
  exports: [
    CosmicComponent,
    InputComponent,
    CheckboxComponent,
    ButtonComponent,
    ToggleComponent,
    TooltipComponent,
    DropdownComponent,
    RadioComponent,
    ExpansionPanelComponent,
    SnackBarComponent,
  ],
})
export class CosmicModule {}

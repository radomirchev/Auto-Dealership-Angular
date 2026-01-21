import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_STEPPER_DIRECTIVES, IgxAvatarComponent, IgxButtonDirective, IgxCheckboxComponent, IgxIconComponent, IgxRadioComponent, IgxRadioGroupDirective } from '@infragistics/igniteui-angular';

@Component({
  selector: 'app-new-cars',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_STEPPER_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxRadioGroupDirective, IgxRadioComponent, IgxCheckboxComponent, IgxAvatarComponent, IgxIconComponent, IgxButtonDirective, FormsModule],
  templateUrl: './new-cars.component.html',
  styleUrls: ['./new-cars.component.scss']
})
export class NewCarsComponent {
  public summaryListSelectedItem?: string;
  public value = 'sedan';
  public value1 = 'standard';
  public value2 = 'gasoline';
  public value3 = 'auto';
  public value4 = 'silver';
  public checked = false;
  public checked1 = false;
  public checked2 = false;
  public checked3 = false;
}

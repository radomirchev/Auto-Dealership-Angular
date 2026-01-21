import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_CARD_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IGX_TABS_DIRECTIVES, IgxAvatarComponent, IgxButtonDirective, IgxCheckboxComponent, IgxIconComponent } from '@infragistics/igniteui-angular';

@Component({
  selector: 'app-account',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_TABS_DIRECTIVES, IGX_CARD_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxCheckboxComponent, IgxButtonDirective, IgxAvatarComponent, IgxIconComponent, FormsModule],
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.scss']
})
export class AccountComponent {
  public savedFiltersListSelectedItem?: string;
  public value?: string;
  public value1?: string;
  public checked = false;
  public value2?: string;
  public value3?: string;
  public value4?: string;
  public value5?: string;
}

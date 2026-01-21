import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IgcFormsModule, IGX_CARD_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from '@infragistics/igniteui-angular';
import { defineComponents, IgcRatingComponent } from 'igniteui-webcomponents';

defineComponents(IgcRatingComponent);

@Component({
  selector: 'app-used-cars',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_LIST_DIRECTIVES, IGX_CARD_DIRECTIVES, IgcFormsModule, IgxButtonDirective, IgxIconComponent, FormsModule],
  templateUrl: './used-cars.component.html',
  styleUrls: ['./used-cars.component.scss']
})
export class UsedCarsComponent {
  public priceRangeListSelectedItem?: string;
  public yearRangeListSelectedItem?: string;
  public categoryListSelectedItem?: string;
  public brandListSelectedItem?: string;
  public value = '1';
  public ngModel = 4;
  public ngModel1 = 3;
  public ngModel2 = 5;
  public ngModel3 = 4;
  public ngModel4 = 5;
  public ngModel5 = 4;
  public ngModel6 = 3;
  public ngModel7 = 4;
  public ngModel8 = 5;
  public ngModel9 = 5;
  public ngModel10 = 4;
  public ngModel11 = 4;
}

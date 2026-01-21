import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { IGX_STEPPER_DIRECTIVES, IgxRadioComponent, IgxRadioGroupDirective, IGX_SELECT_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxCheckboxComponent, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent, IgxButtonDirective } from '@infragistics/igniteui-angular';
import { NewCarsComponent } from './new-cars.component';

describe('NewCarsComponent', () => {
  let component: NewCarsComponent;
  let fixture: ComponentFixture<NewCarsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewCarsComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_STEPPER_DIRECTIVES, IgxRadioComponent, IgxRadioGroupDirective, IGX_SELECT_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxCheckboxComponent, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent, IgxButtonDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewCarsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

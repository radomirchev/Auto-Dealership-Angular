import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';

import { IGX_BANNER_DIRECTIVES, IgxButtonDirective, IGX_CAROUSEL_DIRECTIVES, IgxIconComponent } from '@infragistics/igniteui-angular';
import { HomeContentViewComponent } from './home-content-view.component';

describe('HomeContentViewComponent', () => {
  let component: HomeContentViewComponent;
  let fixture: ComponentFixture<HomeContentViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeContentViewComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, RouterTestingModule, IGX_BANNER_DIRECTIVES, IgxButtonDirective, IGX_CAROUSEL_DIRECTIVES, IgxIconComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeContentViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

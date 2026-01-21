import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IGX_BANNER_DIRECTIVES, IGX_CAROUSEL_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from '@infragistics/igniteui-angular';

@Component({
  selector: 'app-home-content-view',
  imports: [IGX_CAROUSEL_DIRECTIVES, IGX_BANNER_DIRECTIVES, IgxButtonDirective, IgxIconComponent, RouterLink],
  templateUrl: './home-content-view.component.html',
  styleUrls: ['./home-content-view.component.scss']
})
export class HomeContentViewComponent {}

import { Component } from '@angular/core';
import { LibCommonModule } from 'lib-common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LibCommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'app-2';
}

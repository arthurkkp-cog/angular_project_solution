import { Component } from '@angular/core';
import { LibCommonModule } from 'lib-common';
import { Lib6Module } from 'lib6';
import { Lib7Module } from 'lib7';
import { Lib8Module } from 'lib8';
import { Lib9Module } from 'lib9';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LibCommonModule, Lib6Module, Lib7Module, Lib8Module, Lib9Module],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'app-3';
}

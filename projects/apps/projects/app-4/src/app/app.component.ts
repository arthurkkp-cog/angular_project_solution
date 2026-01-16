import { Component } from '@angular/core';
import { LibCommonModule } from 'lib-common';
import { Lib10Module } from 'lib10';
import { Lib11Module } from 'lib11';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LibCommonModule, Lib10Module, Lib11Module],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'app-4';
}

import { Component } from '@angular/core';
import { LibCommonModule } from 'lib-common';
import { Lib1Module } from 'lib1';
import { Lib2Module } from 'lib2';
import { Lib3Module } from 'lib3';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LibCommonModule, Lib1Module, Lib2Module, Lib3Module],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'app-1';
}

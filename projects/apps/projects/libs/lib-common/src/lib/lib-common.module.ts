import { NgModule } from '@angular/core';

import { TestComponent } from './components/test/test.component';

@NgModule({
  imports: [
    TestComponent
  ],
  exports: [
    TestComponent
  ]
})
export class LibCommonModule { }

export {
    TestComponent
}

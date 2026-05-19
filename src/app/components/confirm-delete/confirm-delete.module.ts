import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { ConfirmDeleteComponent } from './confirm-delete.component';

@NgModule({
  imports: [
    CommonModule,
    IonicModule
  ],
  declarations: [ConfirmDeleteComponent],
  exports: [ConfirmDeleteComponent]
})
export class ConfirmDeleteModule {}

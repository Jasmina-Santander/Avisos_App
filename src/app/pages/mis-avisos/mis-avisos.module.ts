import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { MisAvisosPageRoutingModule } from './mis-avisos-routing.module';
import { MisAvisosPage } from './mis-avisos.page';

import { ConfirmDeleteModule } from '../../components/confirm-delete/confirm-delete.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MisAvisosPageRoutingModule,
    ConfirmDeleteModule
  ],
  declarations: [MisAvisosPage]
})
export class MisAvisosPageModule {}

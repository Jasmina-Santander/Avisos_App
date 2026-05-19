import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DetalleAvisoPageRoutingModule } from './detalle-aviso-routing.module';

import { DetalleAvisoPage } from './detalle-aviso.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DetalleAvisoPageRoutingModule
  ],
  declarations: [DetalleAvisoPage]
})
export class DetalleAvisoPageModule {}

import { Component } from '@angular/core';
import { AvisosService, Aviso } from '../../services/avisos.service';
import { ModalController } from '@ionic/angular';
import { ConfirmDeleteComponent } from '../../components/confirm-delete/confirm-delete.component';

@Component({
  selector: 'app-mis-avisos',
  templateUrl: './mis-avisos.page.html',
  styleUrls: ['./mis-avisos.page.scss'],
  standalone: false
})
export class MisAvisosPage {

  avisos: Aviso[] = [];

  constructor(
    private servicio: AvisosService,
    private modalCtrl: ModalController
  ) {}

  ionViewWillEnter() {
    setTimeout(() => {
      this.cargarAvisos();
    }, 50);
  }

  async cargarAvisos() {
    this.avisos = await this.servicio.obtenerAvisos();
  }

  async abrirModal(index: number) {

    const aviso = this.avisos[index];

    const modal = await this.modalCtrl.create({
      component: ConfirmDeleteComponent,
      componentProps: {
        titulo: aviso.titulo,
        descripcion: aviso.descripcion
      }
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();

    if (data === true) {
      await this.servicio.eliminar(index);

      // recargar después de eliminar
      this.cargarAvisos();
    }
  }
}

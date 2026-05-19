import { Component, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-confirm-delete',
  templateUrl: './confirm-delete.component.html',
  styleUrls: ['./confirm-delete.component.scss'],
  standalone: false
})
export class ConfirmDeleteComponent {

  @Input() titulo: string = '';
  @Input() descripcion: string = '';

   @Output() confirmarEliminacion = new EventEmitter<boolean>();

  constructor(private modalCtrl: ModalController) {}

  confirmar() {
    this.confirmarEliminacion.emit(true);
    this.modalCtrl.dismiss(true);
  }

  cancelar() {
    this.confirmarEliminacion.emit(false);
    this.modalCtrl.dismiss(false);
  }
}

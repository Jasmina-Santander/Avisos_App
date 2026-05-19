import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AvisosService } from '../../services/avisos.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-crear-aviso',
  templateUrl: './crear-aviso.page.html',
  styleUrls: ['./crear-aviso.page.scss'],
  standalone: false
})
export class CrearAvisoPage {

  titulo = '';
  descripcion = '';
  imagen = '';

  errorTitulo = false;
  errorDescripcion = false;

  constructor(
    private servicio: AvisosService,
    private router: Router
  ) {}

  async abrirCamara() {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Camera
    });

    this.imagen = image.dataUrl!;
  }

  async guardar() {

    const tituloLimpio = this.titulo.trim();
    const descripcionLimpia = this.descripcion.trim();

    this.errorTitulo = false;
    this.errorDescripcion = false;

    let valido = true;

    if (tituloLimpio.length < 5) {
      this.errorTitulo = true;
      valido = false;
    }

    if (descripcionLimpia.length < 20) {
      this.errorDescripcion = true;
      valido = false;
    }

    if (!this.imagen) {
      valido = false;
    }

    if (!valido) return;

 await this.servicio.agregar({
   titulo: tituloLimpio,
   descripcion: descripcionLimpia,
   imagen: this.imagen,
   fecha: new Date().toISOString()
 });

 await this.router.navigateByUrl('/mis-avisos', { replaceUrl: true });
  }
}

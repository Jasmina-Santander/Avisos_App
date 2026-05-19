import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export interface Aviso {
  titulo: string;
  descripcion: string;
  imagen: string;
  fecha: string;
}

@Injectable({
  providedIn: 'root'
})
export class AvisosService {

  private key = 'avisos';

  constructor() {}

  async obtenerAvisos(): Promise<Aviso[]> {
    const data = await Preferences.get({ key: this.key });

    if (!data.value) return [];

    return JSON.parse(data.value);
  }

  async agregar(aviso: Aviso) {
    const avisos = await this.obtenerAvisos();
    avisos.push(aviso);

    await Preferences.set({
      key: this.key,
      value: JSON.stringify(avisos)
    });
  }

  async eliminar(index: number) {
    const avisos = await this.obtenerAvisos();
    avisos.splice(index, 1);

    await Preferences.set({
      key: this.key,
      value: JSON.stringify(avisos)
    });
  }
}

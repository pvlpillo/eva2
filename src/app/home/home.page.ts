import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton
} from '@ionic/angular/standalone';

import { Citas, Cita } from '../services/citas';
import { TarjetaCitaComponent } from '../components/tarjeta-cita/tarjeta-cita.component';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    TarjetaCitaComponent,
    NgIf
  ],
})
export class HomePage {

  cita!: Cita;
  permitirBorrar = false;

  constructor(private citasService: Citas) {
    this.cita = this.citasService.obtenerCitaAleatoria();

    const valorGuardado = localStorage.getItem('permitirBorrarCitas');
    if (valorGuardado !== null) {
      this.permitirBorrar = JSON.parse(valorGuardado);
    }
  }

  borrarCita() {
    // Solo eliminamos visualmente
    this.cita = undefined as any;
  }
}

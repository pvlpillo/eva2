import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgIf } from '@angular/common';
import { IonCard, IonCardContent, IonButton } from '@ionic/angular/standalone';
import { Cita } from '../../services/citas';

@Component({
  selector: 'app-tarjeta-cita',
  templateUrl: './tarjeta-cita.component.html',
  styleUrls: ['./tarjeta-cita.component.scss'],
  standalone: true,
  imports: [NgIf, IonCard, IonCardContent, IonButton],
})
export class TarjetaCitaComponent {

  @Input() cita!: Cita;
  @Input() permitirBorrar = false;
  @Output() borrar = new EventEmitter<void>();

  onBorrarCita() {
    this.borrar.emit();
  }

}

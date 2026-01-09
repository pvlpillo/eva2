import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonInput
} from '@ionic/angular/standalone';

import { CommonModule } from '@angular/common';
import { Citas, Cita } from '../../services/citas';

@Component({
  selector: 'app-gestionar-citas',
  templateUrl: './gestionar-citas.page.html',
  styleUrls: ['./gestionar-citas.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,  // Necesario para Reactive Forms
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonButton,
    IonInput
  ]
})
export class GestionarCitasPage implements OnInit {

  citas: Cita[] = [];

  // 🔹 Formulario reactivo
  formCita!: FormGroup;

  constructor(private citasService: Citas) {}

  ngOnInit() {
    // 🔹 Obtener citas existentes
    this.citas = this.citasService.obtenerCitas();

    // 🔹 Inicializar el formulario con validaciones
    this.formCita = new FormGroup({
      texto: new FormControl('', [Validators.required, Validators.minLength(5)]),
      autor: new FormControl('', [Validators.required, Validators.minLength(2)])
    });
  }

  // 🔹 Eliminar cita existente
  eliminarCita(index: number) {
    this.citasService.eliminarCita(index);
    this.citas = this.citasService.obtenerCitas();
  }

  // 🔹 Agregar nueva cita
  agregarCita() {
    // Marcar todos los campos como tocados para mostrar errores
    this.formCita.markAllAsTouched();

    // Validar el formulario
    if (this.formCita.invalid) {
      return; // No agregar si hay errores
    }

    // Agregar cita al servicio
    this.citasService.agregarCita({
      text: this.formCita.value.texto,
      autor: this.formCita.value.autor
    });

    // Refrescar la lista
    this.citas = this.citasService.obtenerCitas();

    // Limpiar el formulario
    this.formCita.reset();
  }

}

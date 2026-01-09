import { Injectable } from '@angular/core';

export interface Cita {
  text: string;
  autor: string;
}

@Injectable({
  providedIn: 'root',
})
export class Citas {

  private citas: Cita[] = [
    {
      text: 'La vida es sueño',
      autor: 'Pedro Calderón de la Barca'
    },
    {
      text: 'Pienso, luego existo',
      autor: 'René Descartes'
    },
    {
      text: 'El conocimiento es poder',
      autor: 'Francis Bacon'
    }
  ];

  // 👉 Para el inicio (Home)
  obtenerCitaAleatoria(): Cita {
    const index = Math.floor(Math.random() * this.citas.length);
    return this.citas[index];
  }

  // 👉 Para gestionar citas
  obtenerCitas(): Cita[] {
    return this.citas;
  }

  agregarCita(cita: Cita) {
    this.citas.push(cita);
  }

  eliminarCita(index: number) {
    this.citas.splice(index, 1);
  }
}

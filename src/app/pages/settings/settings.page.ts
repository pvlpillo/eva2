import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonToggle
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonLabel,
    IonToggle
  ],
})
export class SettingsPage {

  permitirBorrarCitas = false;

  constructor() {
    const valorGuardado = localStorage.getItem('permitirBorrarCitas');
    if (valorGuardado !== null) {
      this.permitirBorrarCitas = JSON.parse(valorGuardado);
    }
  }

  onToggleChange(event: any) {
    this.permitirBorrarCitas = event.detail.checked;
    localStorage.setItem(
      'permitirBorrarCitas',
      JSON.stringify(this.permitirBorrarCitas)
    );
  }

}

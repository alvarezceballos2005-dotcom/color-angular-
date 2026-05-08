import { Component } from '@angular/core';
import { CambioColorComponent } from './cambio-color/cambio-color.component';
import { BotonesComponent } from './botones/botones.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CambioColorComponent, BotonesComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  color: string = 'white';

  cambiarColor(colorNuevo: string) {
    this.color = colorNuevo;
  }

}
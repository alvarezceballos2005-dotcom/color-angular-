import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-cambio-color',
  standalone: true,
  templateUrl: './cambio-color.component.html',
  styleUrls: ['./cambio-color.component.scss']
})
export class CambioColorComponent {

  @Input() color: string = 'white';

}

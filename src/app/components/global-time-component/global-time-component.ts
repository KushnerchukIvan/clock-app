import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GlobalTimeService } from '../../services/global-time-service';

@Component({
  selector: 'app-global-time-component',
  imports: [FormsModule],
  templateUrl: './global-time-component.html',
  styleUrl: './global-time-component.scss',
})
export class GlobalTimeComponent {
  g = inject(GlobalTimeService);
}
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TimerService } from '../../services/timer-service'; 

@Component({
  selector: 'app-timer-component',
  imports: [FormsModule],
  templateUrl: './timer-component.html',
  styleUrl: './timer-component.scss',
})
export class TimerComponent {
  t = inject(TimerService);
}
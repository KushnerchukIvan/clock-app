import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { StopwatchService } from '../../services/stopwatch-service';

@Component({
  selector: 'app-stopwatch-component',
  imports: [],
  templateUrl: './stopwatch-component.html',
  styleUrl: './stopwatch-component.scss',
})
export class StopwatchComponent {
  sw = inject(StopwatchService);
}

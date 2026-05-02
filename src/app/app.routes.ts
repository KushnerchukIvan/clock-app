import { Routes } from '@angular/router';
import { TimerComponent } from './components/timer-component/timer-component';
import { StopwatchComponent } from './components/stopwatch-component/stopwatch-component';
import { GlobalTimeComponent } from './components/global-time-component/global-time-component';

export const routes: Routes = [
    {path: '', component: GlobalTimeComponent},
    {path: 'timer', component: TimerComponent},
    {path: 'stopwatch', component: StopwatchComponent}
];

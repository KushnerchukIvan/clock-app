import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TimerService {

  hours = signal<number>(0);
  minutes = signal<number>(0);
  seconds = signal<number>(0);
  isRunning = signal<boolean>(false);

  private timerInterval: any;

  pad(value: number): string {
    return String(value ?? 0).padStart(2, '0');
  }

  start() {
    if (this.isRunning()) return;
    this.isRunning.set(true);

    let totalSeconds = (this.hours() * 3600) + (this.minutes() * 60) + this.seconds();

    this.timerInterval = setInterval(() => {
      if (totalSeconds <= 0) {
        this.pause();
        alert('time is up!');
        return;
      }
      totalSeconds--;
      this.hours.set(Math.floor(totalSeconds / 3600));
      this.minutes.set(Math.floor((totalSeconds % 3600) / 60));
      this.seconds.set(totalSeconds % 60);
    }, 1000);
  }

  pause() {
    clearInterval(this.timerInterval);
    this.isRunning.set(false);
  }

  reset() {
    this.pause();
    this.hours.set(0);
    this.minutes.set(0);
    this.seconds.set(0);
  }
}
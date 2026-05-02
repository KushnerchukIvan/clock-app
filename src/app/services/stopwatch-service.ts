import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StopwatchService {

  hours = signal<number>(0);
  minutes = signal<number>(0);
  seconds = signal<number>(0);
  isRunning = signal<boolean>(false);
  laps = signal<string[]>([]);

  private stopwatchInterval: any;

  pad(value: number): string {
    return String(value ?? 0).padStart(2, '0');
  }

  start() {
    if (this.isRunning()) return;
    this.isRunning.set(true);

    let totalSeconds = (this.hours() * 3600) + (this.minutes() * 60) + this.seconds();

    this.stopwatchInterval = setInterval(() => {
      totalSeconds++;
      this.hours.set(Math.floor(totalSeconds / 3600));
      this.minutes.set(Math.floor((totalSeconds % 3600) / 60));
      this.seconds.set(totalSeconds % 60);
    }, 1000);
  }

  stop() {
    clearInterval(this.stopwatchInterval);
    this.isRunning.set(false);
  }

  lap() {
    const time = `${this.pad(this.hours())} : ${this.pad(this.minutes())} : ${this.pad(this.seconds())}`;
    this.laps.update(laps => [...laps, time]);
  }

  reset() {
    this.stop();
    this.laps.set([]);
    this.hours.set(0);
    this.minutes.set(0);
    this.seconds.set(0);
  }
}
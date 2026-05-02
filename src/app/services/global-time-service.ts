import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalTimeService {

  currentTime = signal<Date>(new Date());
  isModalOpen = signal<boolean>(false);
  myClocks = signal<any[]>([]);
  selectedCity = signal<any>(null);

  cities = [
    { name: 'Kyiv', zone: 'Europe/Kyiv' },
    { name: 'London', zone: 'Europe/London' },
    { name: 'New-York', zone: 'America/New_York' },
    { name: 'Tokyo', zone: 'Asia/Tokyo' }
  ];

  constructor() {
    setInterval(() => {
      this.currentTime.set(new Date());
    }, 1000);
  }

  openModal() {
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  selectAndClose() {
    const city = this.selectedCity();
    if (!city) {
      this.closeModal();
      return;
    }

    if (this.myClocks().includes(city)) {
      alert('City is already used!');
    } else {
      this.myClocks.update(clocks => [...clocks, city]);
    }
    this.closeModal();
  }

  getTimeForZone(zone: string): string {
    return this.currentTime().toLocaleTimeString('en-GB', {
      timeZone: zone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  }
}
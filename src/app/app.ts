import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Busbooking } from '../busbooking/busbooking';

@Component({
  selector: 'app-root',
  imports: [Busbooking],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('BusBookingEx');
}

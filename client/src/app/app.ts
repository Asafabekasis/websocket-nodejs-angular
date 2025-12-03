import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, signal, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  protected readonly title = signal('client');

  private ws!: WebSocket;

  constructor(private changeDetectorRef: ChangeDetectorRef) {

    this.ws = new WebSocket('ws://localhost:1000');
    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log('WebSocket message:', data);

      this.title.set(data.time);
      this.changeDetectorRef.detectChanges();
    };

    this.ws.onopen = () => {
      console.log('WebSocket connected');
    };

    this.ws.onclose = () => {
      console.log('WebSocket disconnected');
    };

  }
}


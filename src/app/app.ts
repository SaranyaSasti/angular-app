import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LifeCycleHooks } from './life-cycle-hooks/life-cycle-hooks';
import { RxjsEssentials } from './rxjs-essentials/rxjs-essentials';
import { Dashboard } from './dashboard/dashboard';

@Component({
  selector: 'app-root',
  imports: [Dashboard],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('InterviewPrep');
  name = 'Saranya';
  changedName(newName: string) {
    console.log(`Changed Name:${newName}`);
    this.name = newName;
  }
}

if (typeof Worker !== 'undefined') {
  // Create a new
  const worker = new Worker(new URL('./app.worker', import.meta.url));
  worker.onmessage = ({ data }) => {
    console.log(`page got message: ${data}`);
  };
  worker.postMessage('hello');
} else {
  // Web Workers are not supported in this environment.
  // You should add a fallback so that your program still executes correctly.
}

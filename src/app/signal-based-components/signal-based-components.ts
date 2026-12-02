import { Component, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { DataService } from '../service/dataService/data-service';

@Component({
  selector: 'app-signal-based-components',
  imports: [],
  templateUrl: './signal-based-components.html',
  styleUrl: './signal-based-components.css',
})
export class SignalBasedComponents {

  private dataService = inject(DataService);

  searchQuery = signal<string>('');

  query$ = toObservable(this.searchQuery);

  result$ = this.query$.pipe(
    debounceTime(300),
    distinctUntilChanged(),
    switchMap((query) => this.dataService.search(query))
  )

  result = toSignal(this.result$, {
    initialValue: []
  })

   updateQuery(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }
}

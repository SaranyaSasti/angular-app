import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { concatMap, debounceTime, distinctUntilChanged, exhaustMap, map, mergeMap, scan, startWith, Subject, switchMap } from 'rxjs';
interface ProductDetail {
  id: string;
  name: string;
  price: number;
}
interface SaveLog {
  timestamp: string;
  itemId: string;
  status: string;
}


@Component({
  selector: 'app-rxjs-essentials',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './rxjs-essentials.html',
  styleUrl: './rxjs-essentials.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RxjsEssentials {
  searchControl = new FormControl('');
  private http = inject(HttpClient);

  //switchMap
  products = toSignal(this.searchControl.valueChanges.pipe(
    startWith(''),
    debounceTime(300),
    distinctUntilChanged(),
    switchMap((query) => {
      return this.http.get<any[]>(`/api/products?q=${query || ''}`);
    })
  ), {
    initialValue: []
  }
  );


  //mergeMap
  private productClick$ = new Subject<string>();

  loadedProducts = toSignal(this.productClick$.pipe(
    mergeMap(id => this.http.get<ProductDetail>(`/api/products/${id}`)),
    scan((accumulatedList, newProduct) => [...accumulatedList, newProduct], [] as ProductDetail[]),
    startWith([])
  ),
    { initialValue: [] });


  loadProduct(id: string) {
    this.productClick$.next(id);
  }

  //concatMap
  private SaveItem$ = new Subject<string>();

  saveLogs = toSignal(this.SaveItem$.pipe(
    concatMap(itemName => this.http.post<SaveLog>('/api/save-item', { name: itemName })
    ),
    scan((accumulatedItem, newItem) => [...accumulatedItem, newItem], [] as SaveLog[]),
    startWith([])
  ), {
    initialValue: []
  })

  queueSave(itemName: string) {
    this.SaveItem$.next(itemName);
  }

  //exhaustMap

  private click$ = new Subject<void>();

  private processing$ = new Subject<boolean>();

  isProcessing = toSignal(this.processing$.pipe(startWith(false)), {
    initialValue: false
  });

  statusMessage = toSignal(this.click$.pipe(map(() => this.processing$.next(true)),
    exhaustMap(() => this.http.post<{ message: string }>('/api/checkout', {}).pipe(
      map(response => {
        this.processing$.next(false);
        return response.message;
      }
      )
    )),
    startWith('Ready to submit.')
  ), {
    initialValue: 'Ready to submit'
  });

  submitPayment() {
    this.click$.next();
  }
}
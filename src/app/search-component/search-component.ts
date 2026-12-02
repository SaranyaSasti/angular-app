import { Component, inject } from '@angular/core';
import { DataService } from '../service/dataService/data-service';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, of, switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-search-component',
  imports: [],
  templateUrl: './search-component.html',
  styleUrl: './search-component.css',
})
export class SearchComponent {


  searchControl = new FormControl('');
  loading = false;
  private searchService = inject(DataService);

  ngOnInit() {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      tap(()=>{
        this.loading=true;
      }),
      switchMap((query) => {
        if (!query || query.trim() === '') {
          this.loading = false;
          return of([]);
        }
        return this.searchService.search();
      })
    )
  }

  onSearch() {
    this.searchService.search('').pipe()
  }
}

import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

// Define the shape of your data
export interface SearchItem {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  // Inject the Angular HttpClient
  private http = inject(HttpClient);
  private apiUrl = 'https://example.com';

  /**
   * Fetches data matching the search query.
   * @param query The text to search for
   */
  search(query: string): Observable<SearchItem[]> {
    // Return an empty array early if the user clears the search box
    if (!query.trim()) {
      return of([]);
    }

    // Set up url query parameters, e.g., ?q=searchTerm
    const params = new HttpParams().set('q', query);

    // Make the GET request and safely handle any network errors
    return this.http.get<SearchItem[]>(this.apiUrl, { params }).pipe(
      catchError(error => {
        console.error('Search API error:', error);
        // Fallback to an empty list so the stream doesn't break
        return of([]);
      })
    );
  }
}
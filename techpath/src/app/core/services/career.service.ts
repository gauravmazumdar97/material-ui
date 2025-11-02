import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, shareReplay } from 'rxjs';

import { CareerPath } from '../models/career-path.model';

@Injectable({ providedIn: 'root' })
export class CareerService {
  private readonly resourceUrl = 'assets/data/careers.json';
  private readonly cache$ = this.http.get<CareerPath[]>(this.resourceUrl).pipe(shareReplay(1));

  constructor(private readonly http: HttpClient) {}

  getCareerPaths(): Observable<CareerPath[]> {
    return this.cache$;
  }

  searchCareerPaths(query: string): Observable<CareerPath[]> {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return this.getCareerPaths();
    }

    return this.getCareerPaths().pipe(
      map((paths) =>
        paths.filter((path) =>
          [path.title, path.level, path.demand, ...(path.tags ?? [])]
            .join(' ')
            .toLowerCase()
            .includes(normalized),
        ),
      ),
    );
  }
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { map } from 'rxjs/operators';

import { CareerPath } from '../../core/models/career-path.model';
import { CareerService } from '../../core/services/career.service';

interface ComparisonRow extends CareerPath {
  salaryRange: string;
  focusAreas: string;
}

@Component({
  selector: 'app-compare',
  templateUrl: './compare.component.html',
  styleUrls: ['./compare.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompareComponent {
  readonly comparison$ = this.careerService.getCareerPaths().pipe(
    map((paths) =>
      paths.map<ComparisonRow>((path) => ({
        ...path,
        salaryRange: this.estimateSalary(path.id),
        focusAreas: (path.tags ?? []).slice(0, 2).join(' · '),
      })),
    ),
  );

  constructor(private readonly careerService: CareerService) {}

  private estimateSalary(id: string): string {
    switch (id) {
      case 'ai-engineer':
        return '$150k - $210k';
      case 'cloud-architect':
        return '$135k - $195k';
      case 'cybersecurity-analyst':
        return '$105k - $150k';
      case 'web-developer':
        return '$95k - $145k';
      default:
        return '$85k - $130k';
    }
  }
}

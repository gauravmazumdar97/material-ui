import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { combineLatest, map, startWith, debounceTime } from 'rxjs';

import { CareerPath } from '../../core/models/career-path.model';
import { CareerService } from '../../core/services/career.service';

interface FeatureItem {
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  readonly hero = {
    eyebrow: 'TechPath',
    title: 'Find your roadmap into tech',
    subtitle: 'Personalized learning paths to help you pivot, level up, or break into in-demand tech roles.',
    ctaLabel: 'Explore Roadmaps',
    placeholder: 'Search by role or demand level',
  };

  readonly featureItems: FeatureItem[] = [
    {
      title: 'Interactive Learning',
      description: 'Guided modules with checkpoints, action plans, and curated resources to keep you engaged.',
      icon: 'sparkles',
    },
    {
      title: 'Real-World Skills',
      description: 'Each roadmap focuses on portfolio-ready projects and the tools teams are hiring for today.',
      icon: 'cpu',
    },
    {
      title: 'Community Driven',
      description: 'Get peer support, accountability, and mentorship as you move through each milestone.',
      icon: 'users',
    },
  ];

  readonly searchControl = new FormControl('', { nonNullable: true });

  readonly careerPaths$ = combineLatest([
    this.careerService.getCareerPaths(),
    this.searchControl.valueChanges.pipe(startWith(''), debounceTime(150)),
  ]).pipe(map(([paths, query]) => this.filterPaths(paths, query)));

  constructor(
    private readonly careerService: CareerService,
    private readonly router: Router,
  ) {}

  onSearchSubmitted(query: string): void {
    this.searchControl.setValue(query);
  }

  onStartLearning(path: CareerPath): void {
    this.router.navigate(['/resources'], {
      queryParams: { focus: path.id },
      state: { highlightedCareer: path },
    });
  }

  scrollToRoadmaps(): void {
    const section = document.getElementById('roadmaps');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  trackByCareer(_: number, item: CareerPath): string {
    return item.id;
  }

  private filterPaths(paths: CareerPath[], query: string): CareerPath[] {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return paths;
    }

    return paths.filter((path) =>
      [path.title, path.description, path.level, path.demand, ...(path.tags ?? [])]
        .join(' ')
        .toLowerCase()
        .includes(normalized),
    );
  }
}

import { ChangeDetectionStrategy, Component } from '@angular/core';

interface ResourceCategory {
  title: string;
  description: string;
  items: Array<{ label: string; url: string; type: 'article' | 'tool' | 'course'; }>;
}

@Component({
  selector: 'app-resources',
  templateUrl: './resources.component.html',
  styleUrls: ['./resources.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResourcesComponent {
  readonly categories: ResourceCategory[] = [
    {
      title: 'Starter Kits',
      description: 'Get grounded with curated guides that demystify the skills behind each role.',
      items: [
        { label: 'TechPath Career Roadmap Playbook', url: '#', type: 'article' },
        { label: 'Portfolio storytelling checklist', url: '#', type: 'tool' },
        { label: 'Mentorship matching worksheet', url: '#', type: 'tool' },
      ],
    },
    {
      title: 'Deep Work Sessions',
      description: 'Structured sprints to ship artifacts that hiring managers can trust.',
      items: [
        { label: 'Data insight studio (SQL + BI)', url: '#', type: 'course' },
        { label: 'Frontend component quality lab', url: '#', type: 'course' },
        { label: 'Cloud architecture review board', url: '#', type: 'article' },
      ],
    },
    {
      title: 'Career Capital',
      description: 'Templates and scorecards to help you measure growth and prepare for interviews.',
      items: [
        { label: 'Interview warm-up bank', url: '#', type: 'tool' },
        { label: 'Impact resume builder', url: '#', type: 'tool' },
        { label: 'Salary negotiation primer', url: '#', type: 'article' },
      ],
    },
  ];
}

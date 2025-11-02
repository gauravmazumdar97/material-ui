import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export interface FeatureCardData {
  title: string;
  description: string;
  icon: string;
  accent?: string;
}

@Component({
  selector: 'app-feature-card',
  templateUrl: './feature-card.component.html',
  styleUrls: ['./feature-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureCardComponent {
  @Input({ required: true }) feature!: FeatureCardData;
}

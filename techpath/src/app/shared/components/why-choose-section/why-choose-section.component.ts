import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { FeatureCardData } from '../feature-card/feature-card.component';

@Component({
  selector: 'app-why-choose-section',
  templateUrl: './why-choose-section.component.html',
  styleUrls: ['./why-choose-section.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhyChooseSectionComponent {
  @Input() title = 'Why choose TechPath?';
  @Input() subtitle = 'A guided platform designed to get you interview-ready with confidence and clarity.';
  @Input() features: FeatureCardData[] = [];
}

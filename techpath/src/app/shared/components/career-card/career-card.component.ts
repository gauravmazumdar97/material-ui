import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

import { CareerPath } from '../../../core/models/career-path.model';

@Component({
  selector: 'app-career-card',
  templateUrl: './career-card.component.html',
  styleUrls: ['./career-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CareerCardComponent {
  @Input({ required: true }) career!: CareerPath;
  @Output() startLearning = new EventEmitter<CareerPath>();

  get demandTone(): string {
    if (!this.career) {
      return 'text-white/70';
    }

    return this.career.demand === 'Very High' ? 'text-emerald-300' : 'text-sky-300';
  }

  onStartLearning(): void {
    this.startLearning.emit(this.career);
  }
}

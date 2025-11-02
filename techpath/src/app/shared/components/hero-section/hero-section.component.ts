import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-hero-section',
  templateUrl: './hero-section.component.html',
  styleUrls: ['./hero-section.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroSectionComponent {
  @Input() eyebrow = '';
  @Input({ required: true }) title!: string;
  @Input() subtitle = '';
  @Input() ctaLabel = 'Get Started';
  @Input() placeholder = 'Search role or interest';
  @Input({ required: true }) searchControl!: FormControl<string>;

  @Output() cta = new EventEmitter<void>();
  @Output() search = new EventEmitter<string>();

  handleSearch(term: string): void {
    this.search.emit(term);
  }

  handleCta(): void {
    this.cta.emit();
  }
}

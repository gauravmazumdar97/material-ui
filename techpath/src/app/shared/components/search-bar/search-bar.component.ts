import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchBarComponent {
  @Input({ required: true }) control!: FormControl<string>;
  @Input() placeholder = 'Search';
  @Output() search = new EventEmitter<string>();

  onSubmit(event: Event): void {
    event.preventDefault();
    if (!this.control) {
      return;
    }
    this.search.emit(this.control.value.trim());
  }

  onClear(): void {
    if (!this.control) {
      return;
    }
    this.control.setValue('');
    this.search.emit('');
  }
}

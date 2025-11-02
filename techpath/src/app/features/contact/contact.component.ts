import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  readonly submitted = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    topic: ['Roadmaps'],
    message: ['', [Validators.required, Validators.minLength(20)]],
    subscribe: [true],
  });

  readonly topics = ['Roadmaps', 'Mentorship', 'Enterprise', 'Community'];

  constructor(private readonly fb: FormBuilder) {}

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitted.set(true);
    const payload = this.form.getRawValue();
    console.info('Contact form submitted', payload);
    this.form.reset({ topic: payload.topic, subscribe: true });
  }
}

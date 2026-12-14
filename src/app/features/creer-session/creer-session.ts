import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SessionService } from '../../core/services/session.service';

@Component({
  selector: 'app-creer-session',
  imports: [ReactiveFormsModule],
  templateUrl: './creer-session.html',
  styleUrl: './creer-session.scss',
})
export class CreerSession {
  private readonly fb = inject(FormBuilder);
  protected readonly sessionService = inject(SessionService);

  readonly form = this.fb.nonNullable.group({
    nom: ['', Validators.required],
    formateur: ['', Validators.required],
  });

  valider(): void {
    if (this.form.invalid) return;
    const {nom, formateur} = this.form.getRawValue();
    this.sessionService.creer(nom, formateur);
    this.form.reset();
  }
}

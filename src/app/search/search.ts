import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ApiHelperService } from '../services/api-helper.service';

@Component({
  selector: 'app-search',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './search.html',
})
export class Search {
  error = signal('');

  form = new FormGroup({
    type: new FormControl<'users' | 'associations'>('users', { nonNullable: true }),
    id: new FormControl<number | null>(null, { validators: [Validators.required, Validators.min(0)] }),
  });

  constructor(private api: ApiHelperService, private router: Router) {}

  async search(): Promise<void> {
    if (this.form.invalid) { return; }
    const { type, id } = this.form.getRawValue();
    try {
      const result = await this.api.get({ endpoint: `/${type}/${id}` });
      if (!result) { throw new Error('vide'); }
      this.router.navigateByUrl(`/${type}/${id}`);
    } catch {
      this.error.set(`Aucun résultat pour l'identifiant ${id}.`);
    }
  }
}

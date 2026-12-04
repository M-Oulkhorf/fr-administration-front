import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ApiHelperService } from '../services/api-helper.service';

@Component({
  selector: 'app-user-create',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './user-create.html',
})
export class UserCreate {
  error = signal('');

  form = new FormGroup({
    lastname: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    firstname: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    age: new FormControl(18, { nonNullable: true, validators: [Validators.required, Validators.min(18)] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  constructor(private api: ApiHelperService, private router: Router) {}

  submit(): void {
    if (this.form.invalid) { return; }
    this.api.post({ endpoint: '/users', data: this.form.getRawValue() })
      .then(user => this.router.navigateByUrl(`/users/${user.id}`))
      .catch(() => this.error.set("La création de l'utilisateur a échoué."));
  }
}

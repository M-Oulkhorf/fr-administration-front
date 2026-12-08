import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ApiHelperService } from '../services/api-helper.service';
import { TokenStorageService } from '../services/token-storage.service';

@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './profile.html',
})
export class Profile implements OnInit {
  message = signal('');
  private id = 0;

  form = new FormGroup({
    lastname: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    firstname: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true }),
  });

  constructor(private api: ApiHelperService, private tokenStorage: TokenStorageService) {}

  async ngOnInit(): Promise<void> {
    this.id = Number(this.tokenStorage.getUsername());
    const user = await this.api.get({ endpoint: `/users/${this.id}` });
    this.form.patchValue({ lastname: user.lastname, firstname: user.firstname });
  }

  async save(): Promise<void> {
    if (this.form.invalid) { return; }
    const { lastname, firstname, password } = this.form.getRawValue();
    const data: Record<string, string> = { lastname, firstname };
    if (password) { data['password'] = password; }   // mot de passe changé seulement s'il est saisi
    try {
      await this.api.put({ endpoint: `/users/${this.id}`, data });
      this.form.patchValue({ password: '' });
      this.message.set('Profil mis à jour.');
    } catch {
      this.message.set('La mise à jour a échoué.');
    }
  }
}

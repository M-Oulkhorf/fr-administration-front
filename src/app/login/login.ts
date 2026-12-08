import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ApiHelperService } from '../services/api-helper.service';
import { TokenStorageService } from '../services/token-storage.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  errorMessage = signal('');

  form = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  constructor(
    private api: ApiHelperService,
    private tokenStorageService: TokenStorageService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    if (this.tokenStorageService.isLogged()) {
      this.router.navigateByUrl('/users');
    }
  }

  login(): void {
    if (this.form.invalid) { return; }
    const { username, password } = this.form.getRawValue();
    this.api.post({ endpoint: '/auth/login', data: { username, password } })
      .then(response => {
        this.tokenStorageService.save(response.access_token, username);
        this.router.navigateByUrl('/users');
      })
      .catch(() => this.errorMessage.set('Identifiant ou mot de passe incorrect.'));
  }
}
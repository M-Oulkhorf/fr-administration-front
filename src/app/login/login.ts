import { Component, signal } from '@angular/core';
import { ApiHelperService } from '../../app/services/api-helper.service'
import { TokenStorageService } from '../../app/services/token-storage.service'
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  errorMessage = signal('');

  constructor(
    private api: ApiHelperService,
    private tokenStorageService: TokenStorageService,
    private router: Router,
  ) {}

  login(): void {
    const username: string = (document.getElementById('username') as HTMLInputElement).value;
    const password: string = (document.getElementById('password') as HTMLInputElement).value;
    this.api.post({ endpoint: '/auth/login', data: { username, password } })
      .then(response => {
        this.tokenStorageService.save(response.access_token, username);
        if (this.tokenStorageService.isLogged()) {
          this.router.navigateByUrl('/users');
        }
      })
      .catch(() => this.errorMessage.set('Identifiant ou mot de passe incorrect.'));
  }
}
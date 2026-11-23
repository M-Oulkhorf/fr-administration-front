import { Component, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { TokenStorageService } from '../services/token-storage.service';

@Component({
  selector: 'app-nav',
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  templateUrl: './nav.html',
  styleUrl: './nav.scss',
})
export class Nav {
  collapsed = input(false);   // menu replié (icônes seules), piloté par le composant parent
  isLogged;

  constructor(
    private service: TokenStorageService,
    private route: Router,
  ) {
    this.isLogged = this.service.logged;
  }

  logout(): void {
    this.service.clear();
    this.route.navigateByUrl('/login');
  }
}
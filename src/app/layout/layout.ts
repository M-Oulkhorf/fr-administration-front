import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Nav } from '../nav/nav';
import { TokenStorageService } from '../services/token-storage.service';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, Nav, MatIconModule],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {
  // menu replié par défaut sur petit écran
  collapsed = signal(window.innerWidth < 992);
  username: string;

  constructor(tokenStorage: TokenStorageService) {
    this.username = tokenStorage.getUsername();
  }

  toggle(): void {
    this.collapsed.update(value => !value);
  }
}
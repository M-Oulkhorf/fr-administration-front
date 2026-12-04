import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Nav } from '../nav/nav';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Nav, MatIconModule, MatButtonModule],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {
  // menu replié par défaut sur petit écran
  collapsed = signal(window.innerWidth < 992);

  toggle(): void {
    this.collapsed.update(value => !value);
  }
}

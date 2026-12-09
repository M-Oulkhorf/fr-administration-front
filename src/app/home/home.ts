import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { ApiHelperService } from '../services/api-helper.service';
import { Association } from '../models/models';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatIconModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  usersCount = signal<number | null>(null);
  associationsCount = signal<number | null>(null);
  minutesCount = signal<number | null>(null);
  recent = signal<Association[]>([]);

  constructor(private api: ApiHelperService) {}

  async ngOnInit(): Promise<void> {
    const [users, associations, minutes] = await Promise.all([
      this.api.get({ endpoint: '/users' }).catch(() => []),
      this.api.get({ endpoint: '/associations' }).catch(() => []),
      this.api.get({ endpoint: '/minutes' }).catch(() => []),
    ]);
    this.usersCount.set(users.length);
    this.associationsCount.set(associations.length);
    this.minutesCount.set(minutes.length);
    // les 5 associations les plus récentes (identifiant le plus grand en premier)
    this.recent.set(
      [...associations].sort((a: Association, b: Association) => b.id - a.id).slice(0, 5)
    );
  }
}
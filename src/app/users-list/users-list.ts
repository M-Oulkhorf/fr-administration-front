import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { ApiHelperService } from '../services/api-helper.service';
import { User } from '../models/models';

@Component({
  selector: 'app-users-list',
  imports: [MatTableModule, MatButtonModule, RouterLink],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss',
})
export class UsersList implements OnInit {
  displayedColumns: string[] = ['id', 'lastname', 'firstname', 'age', 'actions'];
  dataSource = signal<User[]>([]);

  constructor(private api: ApiHelperService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.get({ endpoint: '/users' }).then(users => this.dataSource.set(users));
  }

  delete(user: User): void {
    if (!confirm(`Supprimer ${user.firstname} ${user.lastname} ?`)) { return; }
    this.api.delete({ endpoint: `/users/${user.id}` }).then(() => this.load());
  }
}

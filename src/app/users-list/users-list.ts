import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, lastValueFrom } from 'rxjs';
import { MatTableModule } from '@angular/material/table';
import { ApiHelperService } from '../../app/services/api-helper.service'

@Component({
  selector: 'app-users-list',
  imports: [MatTableModule],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss',
})
export class UsersList implements OnInit {
  displayedColumns: string[] = ['id', 'lastname', 'firstname', 'age'];
  dataSource = signal<any[]>([]);

  constructor(private api: ApiHelperService) {}

  ngOnInit(): void {
    this.api.get({ endpoint: '/users' }).then(users => this.dataSource.set(users));
  }
}
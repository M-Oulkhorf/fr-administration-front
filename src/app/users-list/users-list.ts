import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, lastValueFrom } from 'rxjs';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-users-list',
  imports: [MatTableModule],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss',
})
export class UsersList implements OnInit {
  displayedColumns: string[] = ['id', 'lastname', 'firstname', 'age'];
  dataSource = signal<any[]>([]);

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const request: Observable<any> =
      this.http.get('http://localhost:3000/users', { observe: 'response' });
    lastValueFrom(request).then(response => this.dataSource.set(response.body));
  }
}
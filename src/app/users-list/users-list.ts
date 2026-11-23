import { Component, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';

export class User {
  constructor(
    public id: number,
    public password: string,
    public lastname: string,
    public firstname: string,
    public age: number
  ) {}
}
const users: User[] = [
  new User(0, 'mdp1', 'Doe', 'John', 23),
  new User(1, 'mdp2', 'Doe', 'Jane', 32),
];

@Component({
  selector: 'app-users-list',
  imports: [MatTableModule],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss',
})
export class UsersList {
  displayedColumns: string[] = ['id', 'lastname', 'firstname', 'age'];
  dataSource = signal<User[]>(users);
}
import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { ApiHelperService } from '../services/api-helper.service';
import { Association } from '../models/models';

@Component({
  selector: 'app-associations-list',
  imports: [MatTableModule, MatButtonModule, RouterLink],
  templateUrl: './associations-list.html',
})
export class AssociationsList implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'members', 'actions'];
  dataSource = signal<Association[]>([]);

  constructor(private api: ApiHelperService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.api.get({ endpoint: '/associations' }).then(list => this.dataSource.set(list));
  }

  delete(association: Association): void {
    if (!confirm(`Supprimer l'association « ${association.name} » ?`)) { return; }
    this.api.delete({ endpoint: `/associations/${association.id}` }).then(() => this.load());
  }
}
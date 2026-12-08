import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ApiHelperService } from '../services/api-helper.service';
import { Association, Role, User } from '../models/models';

@Component({
  selector: 'app-association-edit',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './association-edit.html',
})
export class AssociationEdit implements OnInit {
  message = signal('');
  users = signal<User[]>([]);
  members = signal<User[]>([]);
  roles = signal<Role[]>([]);
  private id = 0;

  infoForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    idUsers: new FormControl<number[]>([], { nonNullable: true }),
  });

  constructor(private api: ApiHelperService, private route: ActivatedRoute) {}

  async ngOnInit(): Promise<void> {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.users.set(await this.api.get({ endpoint: '/users' }));
    await this.load();
  }

  private async load(): Promise<void> {
    const association: Association = await this.api.get({ endpoint: `/associations/${this.id}` });
    const members: User[] = await this.api.get({ endpoint: `/associations/${this.id}/members` });
    const allRoles: Role[] = await this.api.get({ endpoint: '/roles' });
    this.members.set(members);
    this.roles.set(allRoles.filter(r => r.idAssociation === this.id));
    this.infoForm.patchValue({ name: association.name, idUsers: members.map(m => m.id) });
  }

  roleOf(idUser: number): string {
    return this.roles().find(r => r.idUser === idUser)?.name ?? '';
  }

  async saveInfo(): Promise<void> {
    if (this.infoForm.invalid) { return; }
    const { name, idUsers } = this.infoForm.getRawValue();
    try {
      // les membres retirés perdent aussi leur rôle dans cette association
      for (const member of this.members().filter(m => !idUsers.includes(m.id))) {
        if (this.roles().some(r => r.idUser === member.id)) {
          await this.api.delete({ endpoint: `/roles/${member.id}/${this.id}` });
        }
      }
      await this.api.put({ endpoint: `/associations/${this.id}`, data: { name, idUsers } });
      await this.load();
      this.message.set('Association mise à jour.');
    } catch {
      this.message.set('La mise à jour a échoué.');
    }
  }

  async saveRole(member: User, value: string): Promise<void> {
    const name = value.trim();
    const exists = this.roles().some(r => r.idUser === member.id);
    const url = `/roles/${member.id}/${this.id}`;
    try {
      if (exists && name) {
        await this.api.put({ endpoint: url, data: { name } });
      } else if (exists) {
        await this.api.delete({ endpoint: url });
      } else if (name) {
        await this.api.post({ endpoint: '/roles', data: { name, idUser: member.id, idAssociation: this.id } });
      }
      await this.load();
      this.message.set('Rôle enregistré.');
    } catch {
      this.message.set("L'enregistrement du rôle a échoué.");
    }
  }
}
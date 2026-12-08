import { Component, OnInit, signal } from '@angular/core';
import {
  FormControl, FormGroup, FormRecord, ReactiveFormsModule, Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ApiHelperService } from '../services/api-helper.service';
import { Association, User } from '../models/models';

@Component({
  selector: 'app-association-create',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './association-create.html',
})
export class AssociationCreate implements OnInit {
  step = signal(1);
  error = signal('');
  users = signal<User[]>([]);
  members = signal<User[]>([]);
  created = signal<Association | null>(null);

  infoForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    idUsers: new FormControl<number[]>([], { nonNullable: true, validators: [Validators.required] }),
  });
  rolesForm = new FormRecord<FormControl<string>>({});
  minuteForm = new FormGroup({
    date: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    content: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  constructor(private api: ApiHelperService, private router: Router) {}

  ngOnInit(): void {
    this.api.get({ endpoint: '/users' }).then(users => this.users.set(users));
  }

  async createAssociation(): Promise<void> {
    if (this.infoForm.invalid) { return; }
    const { name, idUsers } = this.infoForm.getRawValue();
    try {
      const association: Association = await this.api.post({ endpoint: '/associations', data: { name, idUsers } });
      this.created.set(association);
      const chosen = this.users().filter(u => idUsers.includes(u.id));
      this.members.set(chosen);
      chosen.forEach(u => this.rolesForm.addControl(String(u.id), new FormControl('', { nonNullable: true })));
      this.error.set('');
      this.step.set(2);
    } catch {
      this.error.set("La création de l'association a échoué.");
    }
  }

  async saveRoles(): Promise<void> {
    const idAssociation = this.created()!.id;
    try {
      for (const user of this.members()) {
        const name = this.rolesForm.controls[String(user.id)].value.trim();
        if (name) {
          await this.api.post({ endpoint: '/roles', data: { name, idUser: user.id, idAssociation } });
        }
      }
      this.error.set('');
      this.step.set(3);
    } catch {
      this.error.set("L'enregistrement des rôles a échoué.");
    }
  }

  async saveMinute(): Promise<void> {
    if (this.minuteForm.invalid) { return; }
    const { date, content } = this.minuteForm.getRawValue();
    try {
      await this.api.post({
        endpoint: '/minutes',
        data: { content, date, idVoters: this.members().map(u => u.id), idAssociation: this.created()!.id },
      });
      this.finish();
    } catch {
      this.error.set("L'enregistrement du procès-verbal a échoué.");
    }
  }

  finish(): void {
    this.router.navigateByUrl(`/associations/${this.created()!.id}`);
  }
}
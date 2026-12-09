import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiHelperService } from '../services/api-helper.service';
import { Association, Role, User } from '../models/models';
import { Collapse } from '../shared/collapse/collapse';

interface Membership { id: number; name: string; role: string; }

@Component({
  selector: 'app-user-detail',
  imports: [RouterLink, Collapse],
  templateUrl: './user-detail.html',
})
export class UserDetail implements OnInit {
  user = signal<User | null>(null);
  memberships = signal<Membership[]>([]);
  notFound = signal(false);

  constructor(private api: ApiHelperService, private route: ActivatedRoute) {}

  async ngOnInit(): Promise<void> {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    try {
      this.user.set(await this.api.get({ endpoint: `/users/${id}` }));
    } catch {
      this.notFound.set(true);
      return;
    }
    const roles: Role[] = await this.api.get({ endpoint: `/users/${id}/roles` });
    const associations: Association[] = await this.api.get({ endpoint: '/associations' });
    const result: Membership[] = [];
    for (const association of associations) {
      const members: User[] = await this.api.get({ endpoint: `/associations/${association.id}/members` });
      if (members.some(member => member.id === id)) {
        const role = roles.find(r => r.idAssociation === association.id);
        result.push({ id: association.id, name: association.name, role: role ? role.name : 'membre' });
      }
    }
    this.memberships.set(result);
  }
}

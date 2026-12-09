import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiHelperService } from '../services/api-helper.service';
import { Association, Minute } from '../models/models';
import { Collapse } from '../shared/collapse/collapse';

@Component({
  selector: 'app-association-detail',
  imports: [RouterLink, Collapse],
  templateUrl: './association-detail.html',
})
export class AssociationDetail implements OnInit {
  association = signal<Association | null>(null);
  minutes = signal<Minute[]>([]);
  notFound = signal(false);

  constructor(private api: ApiHelperService, private route: ActivatedRoute) {}

  async ngOnInit(): Promise<void> {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    try {
      this.association.set(await this.api.get({ endpoint: `/associations/${id}` }));
      this.minutes.set(await this.api.get({
        endpoint: `/associations/${id}/minutes`,
        queryParams: { sort: 'date', order: 'DESC' },
      }));
    } catch {
      this.notFound.set(true);
    }
  }
}
import { Component, input, model } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

let nextId = 0;

@Component({
  selector: 'app-collapse',
  imports: [MatIconModule],
  templateUrl: './collapse.html',
  styleUrl: './collapse.scss',
})
export class Collapse {
  heading = input.required<string>();
  open = model(true); // ouvert par défaut; modifiable depuis le parent avec [(open)]
  readonly bodyId = `collapse-body-${nextId++}`;

  toggle(): void {
    this.open.update(value => !value);
  }
}
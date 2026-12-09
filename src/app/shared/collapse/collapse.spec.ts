import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Collapse } from './collapse';

@Component({
  imports: [Collapse],
  template: `<app-collapse heading="Informations"><p>Contenu</p></app-collapse>`,
})
class Host {}

describe('Collapse', () => {
  it('affiche le titre et le contenu projeté', async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const text = fixture.nativeElement.textContent;
    expect(text).toContain('Informations');
    expect(text).toContain('Contenu');
  });

  it('se replie et se déplie au clic, avec aria-expanded à jour', async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button.collapse-header');
    expect(button.getAttribute('aria-expanded')).toBe('true');

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
  });
});
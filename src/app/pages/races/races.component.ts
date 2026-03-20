import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../api.service';

@Component({
  selector: 'app-races',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './races.component.html',
})
export class RacesComponent implements OnInit {
  races: any[] = [];
  form: any = this.emptyForm();
  editId: number | null = null;

  constructor(private api: ApiService) {}

  ngOnInit() { this.load(); }

  load() { this.api.getRaces().subscribe(r => this.races = r); }

  emptyForm() {
    return { nom: '', prix_nourriture_g: '', prix_oeuf_unitaire: '', prix_vente_g: '' };
  }

  submit() {
    if (this.editId) {
      this.api.updateRace(this.editId, this.form).subscribe(() => { this.reset(); this.load(); });
    } else {
      this.api.createRace(this.form).subscribe(() => { this.reset(); this.load(); });
    }
  }

  edit(r: any) {
    this.editId = r.id;
    this.form = { nom: r.nom, prix_nourriture_g: r.prix_nourriture_g, prix_oeuf_unitaire: r.prix_oeuf_unitaire, prix_vente_g: r.prix_vente_g };
  }

  delete(id: number) {
    if (confirm('Supprimer cette race ?')) this.api.deleteRace(id).subscribe(() => this.load());
  }

  reset() { this.form = this.emptyForm(); this.editId = null; }
}

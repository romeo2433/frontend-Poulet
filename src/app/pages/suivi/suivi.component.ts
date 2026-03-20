import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../api.service';

@Component({
  selector: 'app-suivi',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './suivi.component.html',
})
export class SuiviComponent implements OnInit {
  suivis: any[] = [];
  lots: any[] = [];
  form: any = this.emptyForm();
  editId: number | null = null;
  filterLotId: number | null = null;

  constructor(private api: ApiService) {}

  ngOnInit() { this.api.getLots().subscribe(l => this.lots = l); this.load(); }

  load() { this.api.getSuivi(this.filterLotId ?? undefined).subscribe(s => this.suivis = s); }

  emptyForm() {
    return { lot_id: '', date_suivi: '', variation_poids: '', poids_nourriture: '', poids_par_jour: '', poids_nourriture_par_jour: '', poids_poulet_semaine: '' };
  }

  submit() {
    if (this.editId) {
      this.api.updateSuivi(this.editId, this.form).subscribe(() => { this.reset(); this.load(); });
    } else {
      this.api.createSuivi(this.form).subscribe(() => { this.reset(); this.load(); });
    }
  }

  edit(s: any) {
    this.editId = s.id;
    this.form = { lot_id: s.lot_id, date_suivi: s.date_suivi?.substring(0,10), variation_poids: s.variation_poids, poids_nourriture: s.poids_nourriture, poids_par_jour: s.poids_par_jour, poids_nourriture_par_jour: s.poids_nourriture_par_jour, poids_poulet_semaine: s.poids_poulet_semaine };
  }

  delete(id: number) {
    if (confirm('Supprimer ce suivi ?')) this.api.deleteSuivi(id).subscribe(() => this.load());
  }

  reset() { this.form = this.emptyForm(); this.editId = null; }

  lotNom(id: number) { return this.lots.find(l => l.id === id)?.race_nom ?? id; }
}

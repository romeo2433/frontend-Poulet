import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../api.service';

@Component({
  selector: 'app-evenements-oeuf',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './evenements-oeuf.component.html',
})
export class EvenementsOeufComponent implements OnInit {
  evenements: any[] = [];
  lots: any[] = [];
  form: any = this.emptyForm();
  editId: number | null = null;
  filterLotId: number | null = null;
  lotCreeMsg: string = '';

  constructor(private api: ApiService) {}

  ngOnInit() { this.api.getLots().subscribe(l => this.lots = l); this.load(); }

  load() { this.api.getEvenementsOeuf(this.filterLotId ?? undefined).subscribe(e => this.evenements = e); }

  emptyForm() { return { lot_id: '', date_evenement: '', nombre_eclos: 0, nombre_perdus: 0 }; }

  submit() {
    if (this.editId) {
      this.api.updateEvenementOeuf(this.editId, this.form).subscribe(() => { this.reset(); this.load(); });
    } else {
      this.api.createEvenementOeuf(this.form).subscribe(() => { this.reset(); this.load(); });
    }
  }

  creerLotDepuisEclos(e: any) {
    const lot = this.lots.find(l => l.id === e.lot_id);
    if (!lot) return;
    const newLot = {
      race_id: lot.race_id,
      nombre_poulets: e.nombre_eclos,
      date_acquisition: e.date_evenement?.substring(0, 10),
      provenance: `Éclosion interne — lot #${e.lot_id}`,
      prix_achat: 0
    };
    this.api.createLot(newLot).subscribe(created => {
      this.api.getLots().subscribe(l => this.lots = l);
      this.lotCreeMsg = `Lot #${created.id} créé avec ${e.nombre_eclos} poulets.`;
      setTimeout(() => this.lotCreeMsg = '', 4000);
    });
  }

  edit(e: any) {
    this.editId = e.id;
    this.form = { lot_id: e.lot_id, date_evenement: e.date_evenement?.substring(0,10), nombre_eclos: e.nombre_eclos, nombre_perdus: e.nombre_perdus };
  }

  delete(id: number) {
    if (confirm('Supprimer cet événement ?')) this.api.deleteEvenementOeuf(id).subscribe(() => this.load());
  }

  reset() { this.form = this.emptyForm(); this.editId = null; }

  lotNom(id: number) { return this.lots.find(l => l.id === id)?.race_nom ?? id; }
}

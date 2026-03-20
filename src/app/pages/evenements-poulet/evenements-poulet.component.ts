import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../api.service';

@Component({
  selector: 'app-evenements-poulet',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './evenements-poulet.component.html',
})
export class EvenementsPouletComponent implements OnInit {
  evenements: any[] = [];
  lots: any[] = [];
  form: any = this.emptyForm();
  editId: number | null = null;
  filterLotId: number | null = null;

  constructor(private api: ApiService) {}

  ngOnInit() { this.api.getLots().subscribe(l => this.lots = l); this.load(); }

  load() { this.api.getEvenementsPoulet(this.filterLotId ?? undefined).subscribe(e => this.evenements = e); }

  emptyForm() { return { lot_id: '', date_evenement: '', nombre_oeufs: 0, nombre_morts: 0 }; }

  submit() {
    if (this.editId) {
      this.api.updateEvenementPoulet(this.editId, this.form).subscribe(() => { this.reset(); this.load(); });
    } else {
      this.api.createEvenementPoulet(this.form).subscribe(() => { this.reset(); this.load(); });
    }
  }

  edit(e: any) {
    this.editId = e.id;
    this.form = { lot_id: e.lot_id, date_evenement: e.date_evenement?.substring(0,10), nombre_oeufs: e.nombre_oeufs, nombre_morts: e.nombre_morts };
  }

  delete(id: number) {
    if (confirm('Supprimer cet événement ?')) this.api.deleteEvenementPoulet(id).subscribe(() => this.load());
  }

  reset() { this.form = this.emptyForm(); this.editId = null; }

  lotNom(id: number) { return this.lots.find(l => l.id === id)?.race_nom ?? id; }
}

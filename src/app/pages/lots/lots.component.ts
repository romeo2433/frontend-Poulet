import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../api.service';

@Component({
  selector: 'app-lots',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lots.component.html',
})
export class LotsComponent implements OnInit {
  lots: any[] = [];
  races: any[] = [];
  form: any = this.emptyForm();
  editId: number | null = null;

  constructor(private api: ApiService) {}

  ngOnInit() { this.load(); this.api.getRaces().subscribe(r => this.races = r); }

  load() { this.api.getLots().subscribe(l => this.lots = l); }

  emptyForm() {
    return { race_id: '', nombre_poulets: '', date_acquisition: '', provenance: '', prix_achat: 0 };
  }

  submit() {
    if (this.editId) {
      this.api.updateLot(this.editId, this.form).subscribe(() => { this.reset(); this.load(); });
    } else {
      this.api.createLot(this.form).subscribe(() => { this.reset(); this.load(); });
    }
  }

  edit(l: any) {
    this.editId = l.id;
    this.form = { race_id: l.race_id, nombre_poulets: l.nombre_poulets, date_acquisition: l.date_acquisition?.substring(0,10), provenance: l.provenance, prix_achat: l.prix_achat };
  }

  delete(id: number) {
    if (confirm('Supprimer ce lot ?')) this.api.deleteLot(id).subscribe(() => this.load());
  }

  reset() { this.form = this.emptyForm(); this.editId = null; }
}

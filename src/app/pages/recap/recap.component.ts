import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../api.service';

@Component({
  selector: 'app-recap',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recap.component.html',
})
export class RecapComponent {
  date: string = new Date().toISOString().substring(0, 10);
  data: any[] = [];
  loaded = false;

  constructor(private api: ApiService) {}

  charger() {
    this.api.getRecap(this.date).subscribe(d => { this.data = d; this.loaded = true; });
  }

  totalCA() { return this.data.reduce((s, r) => s + parseFloat(r.chiffre_affaires), 0).toFixed(2); }
  totalBenefice() { return this.data.reduce((s, r) => s + parseFloat(r.benefice), 0).toFixed(2); }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule, NgIf, NgFor } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Facture {
  idFacture: number;
  numero: string;
  montant: number;
  dateEmission: string;
  statutFacture: string;
}

@Component({
  selector: 'app-client-factures',
  standalone: true, 
  imports: [CommonModule, NgIf, NgFor, HttpClientModule, FormsModule],
  templateUrl: './client-factures.html',
  styleUrl: './client-factures.css'
})
export class ClientFactures  implements OnInit {
  clientId!: number;
  factures: Facture[] = [];
  isLoading = true;
   newFacture = { numero: '', montant: 0 };
  showAddForm = false;
  toggleAddForm() {
  this.showAddForm = !this.showAddForm;
}

  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) {}
  goBack() {
  this.router.navigate(['/admin-interface']);}

  ngOnInit(): void {
    // Récupère l'id du client depuis l'URL
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.clientId = +id;
        this.loadFactures();
      }
    });
  }
  addFacture() {
  if (!this.newFacture.numero || this.newFacture.montant <= 0) {
    alert('Veuillez remplir tous les champs correctement.');
    return;
  }

  this.http.post<Facture>(
    `http://localhost:8089/SafeBillCheck/FactureController/createFactureWithSignature/${this.clientId}`,
    this.newFacture
  ).subscribe({
    next: (savedFacture) => {
      alert('Facture ajoutée avec succès !');
      this.showAddForm = false;
      this.newFacture = { numero: '', montant: 0 };
      this.loadFactures(); // recharge la liste des factures
    },
    error: (err) => {
      console.error('Erreur lors de l\'ajout de la facture', err);
      alert('Erreur lors de l\'ajout de la facture.');
    }
  });}

  loadFactures() {
    this.isLoading = true;
    this.http.get<Facture[]>(`http://localhost:8089/SafeBillCheck/FactureController/GetFactureByClientId/${this.clientId}`)
      .subscribe({
        next: (data) => {
          this.factures = data;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Erreur lors de la récupération des factures', err);
          this.isLoading = false;
        }
      });
  }
}

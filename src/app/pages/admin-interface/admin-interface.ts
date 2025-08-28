import { Component, OnInit } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router'
import { Logout } from '../logout/logout';

interface Utilisateur {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-admin-interface',
    standalone: true,
  imports: [NgIf, NgFor, Logout],
  templateUrl: './admin-interface.html',
  styleUrl: './admin-interface.css'
})


export class AdminInterface implements OnInit {


  

   goToAddAdmin() {
    this.router.navigate(['/add-admin']);
  }
    // Nouvelle méthode pour naviguer vers les factures d’un client
  goToClientFactures(clientId: number) {
    this.router.navigate(['/client-factures', clientId]);
  }

  clients: Utilisateur[] = [];
  isLoading = true;

  constructor(private http: HttpClient, private router: Router) {}
   
  ngOnInit(): void {
    this.http.get<Utilisateur[]>('http://localhost:8089/SafeBillCheck/RegisterController/GetClients').subscribe({
      next: (data) => {
        this.clients = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des clients', err);
        this.isLoading = false;
      }
    });
  }

  
}

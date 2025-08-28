import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';   // ⬅️ obligatoire pour ngModel / ngForm

@Component({
  selector: 'app-signup',
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
  standalone: true,   // ⬅️ ton composant est standalone
  imports: [CommonModule, FormsModule]   // ⬅️ on importe ici
})
export class SignupComponent {
  
 
  user = {
    nom: '',
    prenom: '',
    email: '',
    password: '',
    telephone: '',
    dateInscription: new Date().toISOString(),
    role: 'CLIENT'
  };

  isLoading = false;
  errorMessage = '';
  constructor(private http: HttpClient, private router: Router) {}

  onSubmit() {
    this.http.post('http://localhost:8089/SafeBillCheck/RegisterController/Register', this.user)
    .subscribe({
      next: (res) => {
        this.isLoading = false;
        console.log("Réponse du serveur :", res); // Debug
        alert('Inscription réussie 🎉');
        this.router.navigate(['/login']); 
      },
      error: (err) => {
        this.isLoading = false;
        console.error("Erreur complète :", err); // Détails complets
        console.error("Message d'erreur :", err.message);
        console.error("Statut HTTP :", err.status);
        console.error("Réponse du serveur :", err.error); // Message d'erreur du backend
        alert(`Erreur ❌ : ${err.error?.message || err.message || "Échec de la connexion au serveur"}`);
        }
      });
  }
}
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-add-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './add-admin.html',
  styleUrls: ['./add-admin.css']
})
export class AddAdmin {
  utilisateur = {
    nom: '',
    prenom: '',
    email: '',
    mdp: '',
    telephone: ''
  };

  message: string = '';

  constructor(private http: HttpClient) {}

  addAdmin() {
    this.http.post('http://localhost:8089/SafeBillCheck/RegisterController/AddAdmin', this.utilisateur)
      .subscribe({
        next: () => {
          this.message = "✅ Admin ajouté avec succès !";
          this.utilisateur = { nom: '', prenom: '', email: '', mdp: '' , telephone: ''}; // reset form
        },
        error: (err) => {
          console.error(err);
          this.message = "❌ Erreur lors de l'ajout de l'admin.";
        }
      });
  }
}

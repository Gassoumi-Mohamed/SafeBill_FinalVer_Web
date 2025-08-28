import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import '@assets/loginTemplate/css/style.css';

// ✅ Interface pour typer la réponse du backend
interface AuthResponse {
  token: string;
  role: string;
  id: number; // Ajout de l'ID utilisateur
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email = '';
  password = '';
  isLoading = false;
  error = '';

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    this.isLoading = true;
    this.error = '';

    this.http.post<AuthResponse>('http://localhost:8089/SafeBillCheck/auth/login', {
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res) => {
        this.isLoading = false;
        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.role);
        localStorage.setItem('userId', (res as any).id); 

        if (res.role === 'ADMIN') {
          this.router.navigate(['/admin-interface']);
        } else if (res.role === 'CLIENT') {
          this.router.navigate(['/client-interface']);
          
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.error = 'Email or password incorrect!';
      }
    });
  }
}

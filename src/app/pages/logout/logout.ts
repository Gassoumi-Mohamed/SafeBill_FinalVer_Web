import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-logout',
  imports: [],
  template: `<button class="btn-logout" (click)="onLogout()">Logout</button>`,
  standalone: true,
  styleUrl: './logout.css'
})
export class Logout {
  constructor(private http: HttpClient, private router: Router) {}

  onLogout() {
    const token = localStorage.getItem('token');
    
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    this.http.post('http://localhost:8089/SafeBillCheck/auth/logout', {}, { headers })
      .pipe(take(1)) // Prend seulement la première émission et se désabonne
      .subscribe({
        next: () => {
          localStorage.removeItem('token');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error('Erreur lors de la déconnexion', err);
          // Même en cas d'erreur, on nettoie le localStorage et on redirige
          localStorage.removeItem('token');
          this.router.navigate(['/login']);
        }
      });
  }
}
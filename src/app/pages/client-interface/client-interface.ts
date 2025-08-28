import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Logout } from '../logout/logout';

@Component({
  selector: 'app-client-interface',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule, Logout],
  templateUrl: './client-interface.html',
  styleUrls: ['./client-interface.css']
})
export class ClientInterface implements OnInit {
  factures: any[] = [];
  clientId: number | null = null;
  isLoading = false;
  error = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.initializeClient();
  }

  initializeClient(): void {
    const storedId = localStorage.getItem('userId');
    if (storedId) {
      this.clientId = Number(storedId);
      console.log('Client ID récupéré:', this.clientId);
      this.loadFactures();
    } else {
      this.error = 'Client non identifié. Veuillez vous reconnecter.';
      console.error(this.error);
      this.router.navigate(['/login']);
    }
  }

  loadFactures(): void {
    if (!this.clientId) {
      this.error = 'ID client manquant';
      return;
    }

    this.isLoading = true;
    this.error = '';

    const apiUrl = `http://localhost:8089/SafeBillCheck/FactureController/GetFactureByClientId/${this.clientId}`;
    
    console.log('Chargement des factures depuis:', apiUrl);

    this.http.get<any[]>(apiUrl).subscribe({
      next: (data) => {
        console.log('Données brutes reçues:', data);
        
        // TRANSFORMATION DES DATES - Ajoutez cette ligne
        this.factures = this.transformDates(data);
        
        console.log('Factures après transformation:', this.factures);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur complète:', err);
        this.error = 'Impossible de charger les factures.';
        this.isLoading = false;
        
        if (err.status === 0) {
          this.error += ' Serveur inaccessible.';
        } else if (err.status === 404) {
          this.error += ' Endpoint non trouvé.';
        }
      }
    });
  }

  // AJOUTEZ CETTE MÉTHODE POUR TRANSFORMER LES DATES
  private transformDates(factures: any[]): any[] {
    return factures.map(facture => {
      // Créez une copie de la facture
      const transformedFacture = { ...facture };
      
      // Transformez la dateEmission si elle existe
      if (facture.dateEmission) {
        transformedFacture.dateEmission = this.convertToDate(facture.dateEmission);
      }
      
      return transformedFacture;
    });
  }

  // AJOUTEZ CETTE MÉTHODE DE CONVERSION
  private convertToDate(localDateTime: any): Date | null {
    if (!localDateTime) {
      console.warn('Date est null ou undefined');
      return null;
    }

    // Si c'est déjà un objet Date
    if (localDateTime instanceof Date) {
      return localDateTime;
    }

    // Si c'est un tableau [année, mois, jour, heure, minute, seconde]
    if (Array.isArray(localDateTime)) {
      console.log('Conversion tableau LocalDateTime:', localDateTime);
      
      try {
        const [year, month, day, hour = 0, minute = 0, second = 0] = localDateTime;
        // Mois -1 car JavaScript utilise 0-11 pour les mois
        return new Date(year, month - 1, day, hour, minute, second);
      } catch (error) {
        console.error('Erreur conversion tableau:', error);
        return null;
      }
    }

    // Si c'est une string ISO (ex: "2024-01-15T10:30:00")
    if (typeof localDateTime === 'string') {
      try {
        return new Date(localDateTime);
      } catch (error) {
        console.error('Erreur conversion string:', error);
        return null;
      }
    }

    console.warn('Format de date non reconnu:', localDateTime);
    return null;
  }

  refreshFactures(): void {
    this.loadFactures();
  }

  // MÉTHODE DE DÉBUGAGE - Optionnelle
  debugDates(): void {
    console.log('=== DÉBUGAGE DES DATES ===');
    this.factures.forEach((facture, index) => {
      console.log(`Facture ${index}:`, {
        dateOriginale: facture.dateEmission,
        type: typeof facture.dateEmission,
        isArray: Array.isArray(facture.dateEmission),
        converted: this.convertToDate(facture.dateEmission)
      });
    });
  }
   voirDetailsFacture(factureId: number): void {
  console.log('Navigation vers details-client-interface avec ID:', factureId);
  
  // Utilisez le bon chemin de route
  this.router.navigate(['/details-client-interface', factureId])
    .then(success => {
      if (success) {
        console.log('Navigation réussie vers /details-client-interface/' + factureId);
      } else {
        console.error('Navigation échouée');
      }
    })
    .catch(error => {
      console.error('Erreur de navigation:', error);
    });}
}
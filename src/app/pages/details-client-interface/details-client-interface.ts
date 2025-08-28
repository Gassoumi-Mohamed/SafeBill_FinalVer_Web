import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-details-client-interface',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './details-client-interface.html',
  styleUrls: ['./details-client-interface.css']
})
export class DetailsClientInterfaceComponent implements OnInit {
  facture: any = null;
  isLoading = false;
  error = '';
  factureId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.factureId = Number(params.get('id'));
      if (this.factureId) this.loadFactureDetails(this.factureId);
      else this.error = 'Aucun ID de facture spécifié';
    });
  }

  loadFactureDetails(id: number): void {
    this.isLoading = true;
    this.error = '';
    const apiUrl = `http://localhost:8089/SafeBillCheck/FactureController/GetByFactureId/${id}`;
    this.http.get<any>(apiUrl).subscribe({
      next: data => { this.facture = data; this.isLoading = false; },
      error: err => {
        this.error = 'Impossible de charger les détails de la facture';
        this.isLoading = false;
      }
    });
  }

  retourListe(): void {
    this.router.navigate(['/client-interface']);
  }

  downloadPdf(): void {
    if (!this.factureId) return;

    const apiUrl = `http://localhost:8089/SafeBillCheck/FactureController/${this.factureId}/pdf`;
    this.http.get(apiUrl, { responseType: 'blob' }).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `facture-${this.facture.numero}.pdf`;
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        console.error('Erreur téléchargement PDF:', err);
        alert('Impossible de télécharger le PDF.');
      }
    });
  }
   verifyQrCode(qrJson: string): void {
    const apiUrl = `http://localhost:8089/SafeBillCheck/FactureController/verify`;
    this.http.post<any>(apiUrl, qrJson, { headers: { 'Content-Type': 'application/json' } })
      .subscribe({
        next: resp => alert(resp.valid ? 'Facture valide' : 'Facture invalide'),
        error: err => alert('Erreur vérification QR code')
      });
  }
}

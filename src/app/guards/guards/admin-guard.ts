import { CanActivateFn } from '@angular/router';

export const adminGuard: CanActivateFn = (route, state) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  // Si pas connecté → redirection vers login
  if (!token) {
    window.location.href = '/login';
    return false;
  }

  // Vérifie si le rôle est bien ADMIN
  if (role === 'ADMIN') {
    return true;
  }

  // Si pas admin → redirection vers le dashboard client
  window.location.href = '/client-dashboard';
  return false;
};

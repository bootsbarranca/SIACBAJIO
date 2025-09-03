import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  menuItems = [
    { icon: 'dashboard', label: 'Dashboard', route: '/dashboard' },
    { icon: 'shopping_cart', label: 'Compras', route: '/purchases' },
    { icon: 'inventory', label: 'Inventario', route: '/inventory' },
    { icon: 'precision_manufacturing', label: 'Producción', route: '/production' },
    { icon: 'receipt', label: 'Facturación', route: '/invoices' }
  ];

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  navigate(route: string) {
    this.router.navigate([route]);
  }

  async logout() {
    await this.authService.signOut();
    this.router.navigate(['/login']);
  }
}
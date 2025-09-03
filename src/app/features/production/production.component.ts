import { Component, OnInit } from '@angular/core';
import { ProductionService, ProductionOrder } from '../../core/services/production.service';

@Component({
  selector: 'app-production',
  templateUrl: './production.component.html',
  styleUrls: ['./production.component.scss']
})
export class ProductionComponent implements OnInit {
  productionOrders: ProductionOrder[] = [];
  loading = true;

  columns = [
    { id: 'Pendiente', title: 'Pendiente', color: '#f59e0b' },
    { id: 'Corte', title: 'Corte', color: '#3b82f6' },
    { id: 'Pespunte', title: 'Pespunte', color: '#8b5cf6' },
    { id: 'Montado', title: 'Montado', color: '#ef4444' },
    { id: 'Terminado', title: 'Terminado', color: '#10b981' }
  ];

  constructor(private productionService: ProductionService) {}

  async ngOnInit() {
    await this.loadProductionOrders();
  }

  async loadProductionOrders() {
    try {
      const { data } = await this.productionService.getProductionOrders();
      this.productionOrders = data || [];
    } catch (error) {
      console.error('Error loading production orders:', error);
    } finally {
      this.loading = false;
    }
  }

  getOrdersByStatus(status: string): ProductionOrder[] {
    return this.productionOrders.filter(order => order.status === status);
  }

  async moveOrder(orderId: string, newStatus: string) {
    try {
      await this.productionService.updateOrderStatus(orderId, newStatus);
      await this.loadProductionOrders(); // Refresh data
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  }

  getStatusColor(status: string): string {
    const column = this.columns.find(col => col.id === status);
    return column?.color || '#6b7280';
  }
}
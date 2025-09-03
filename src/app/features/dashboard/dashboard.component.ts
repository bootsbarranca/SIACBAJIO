import { Component, OnInit } from '@angular/core';
import { ProductsService, ProductVariant } from '../../core/services/products.service';
import { ProductionService, ProductionOrder } from '../../core/services/production.service';
import { InvoicesService, Invoice } from '../../core/services/invoices.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  productVariants: ProductVariant[] = [];
  productionOrders: ProductionOrder[] = [];
  invoices: Invoice[] = [];
  loading = true;

  // Dashboard metrics
  totalProducts = 0;
  lowStockItems = 0;
  pendingInvoices = 0;
  monthlyRevenue = 0;
  productionProgress = 0;

  constructor(
    private productsService: ProductsService,
    private productionService: ProductionService,
    private invoicesService: InvoicesService
  ) {}

  async ngOnInit() {
    await this.loadDashboardData();
  }

  async loadDashboardData() {
    try {
      // Load product variants
      const { data: variants } = await this.productsService.getProductVariants();
      this.productVariants = variants || [];
      
      // Load production orders
      const { data: orders } = await this.productionService.getProductionOrders();
      this.productionOrders = orders || [];
      
      // Load invoices
      const { data: invoices } = await this.invoicesService.getInvoices();
      this.invoices = invoices || [];

      this.calculateMetrics();
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      this.loading = false;
    }
  }

  private calculateMetrics() {
    // Total products
    this.totalProducts = this.productVariants.length;

    // Low stock items
    this.lowStockItems = this.productVariants.filter(
      variant => variant.stock_actual <= variant.stock_minimo
    ).length;

    // Pending invoices
    this.pendingInvoices = this.invoices.filter(
      invoice => invoice.status === 'Pendiente'
    ).length;

    // Monthly revenue (current month)
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    this.monthlyRevenue = this.invoices
      .filter(invoice => {
        const invoiceDate = new Date(invoice.issue_date);
        return invoiceDate.getMonth() === currentMonth && 
               invoiceDate.getFullYear() === currentYear &&
               invoice.status === 'Pagada';
      })
      .reduce((sum, invoice) => sum + invoice.total, 0);

    // Production progress
    const completedOrders = this.productionOrders.filter(
      order => order.status === 'Terminado'
    ).length;
    this.productionProgress = this.productionOrders.length > 0 
      ? (completedOrders / this.productionOrders.length) * 100 
      : 0;
  }

  getProductionStatusCount(status: string): number {
    return this.productionOrders.filter(order => order.status === status).length;
  }
}
import { Component, OnInit } from '@angular/core';
import { InvoicesService, Invoice } from '../../core/services/invoices.service';

@Component({
  selector: 'app-invoices',
  templateUrl: './invoices.component.html',
  styleUrls: ['./invoices.component.scss']
})
export class InvoicesComponent implements OnInit {
  invoices: Invoice[] = [];
  filteredInvoices: Invoice[] = [];
  loading = true;
  searchTerm = '';

  constructor(private invoicesService: InvoicesService) {}

  async ngOnInit() {
    await this.loadInvoices();
  }

  async loadInvoices() {
    try {
      const { data } = await this.invoicesService.getInvoices();
      this.invoices = data || [];
      this.filteredInvoices = [...this.invoices];
    } catch (error) {
      console.error('Error loading invoices:', error);
    } finally {
      this.loading = false;
    }
  }

  onSearch() {
    if (!this.searchTerm.trim()) {
      this.filteredInvoices = [...this.invoices];
      return;
    }

    this.filteredInvoices = this.invoices.filter(invoice =>
      invoice.invoice_number.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      invoice.customers?.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Pagada': return 'status-paid';
      case 'Enviada': return 'status-sent';
      case 'Pendiente': return 'status-pending';
      case 'Vencida': return 'status-overdue';
      default: return 'status-pending';
    }
  }

  async updateInvoiceStatus(invoiceId: string, newStatus: string) {
    try {
      await this.invoicesService.updateInvoiceStatus(invoiceId, newStatus);
      await this.loadInvoices(); // Refresh data
    } catch (error) {
      console.error('Error updating invoice status:', error);
    }
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('es-ES');
  }
}
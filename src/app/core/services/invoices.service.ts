import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';

export interface Invoice {
  id: string;
  invoice_number: string;
  customer_id: string;
  issue_date: string;
  due_date?: string;
  subtotal: number;
  tax: number;
  total: number;
  status: 'Pagada' | 'Pendiente' | 'Vencida' | 'Enviada';
  payment_date?: string;
  notes: string;
  created_at: string;
  updated_at: string;
  customers?: any;
  invoice_items?: any[];
}

@Injectable({
  providedIn: 'root'
})
export class InvoicesService {
  constructor(private supabase: SupabaseService) {}

  async getInvoices() {
    const { data, error } = await this.supabase.client
      .from('invoices')
      .select(`
        *,
        customers (*),
        invoice_items (
          *,
          product_variants (
            *,
            products (*)
          )
        )
      `)
      .order('issue_date', { ascending: false });
    return { data, error };
  }

  async updateInvoiceStatus(invoiceId: string, status: string) {
    const updateData: any = { 
      status,
      updated_at: new Date().toISOString()
    };

    if (status === 'Pagada') {
      updateData.payment_date = new Date().toISOString();
    }

    const { data, error } = await this.supabase.client
      .from('invoices')
      .update(updateData)
      .eq('id', invoiceId);
    return { data, error };
  }

  async createInvoice(invoice: Partial<Invoice>) {
    const { data, error } = await this.supabase.client
      .from('invoices')
      .insert(invoice);
    return { data, error };
  }
}
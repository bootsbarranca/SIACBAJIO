import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';

export interface ProductionOrder {
  id: string;
  order_number: string;
  product_variant_id: string;
  quantity: number;
  status: 'Pendiente' | 'Corte' | 'Pespunte' | 'Montado' | 'Terminado';
  description: string;
  start_date: string;
  estimated_completion?: string;
  actual_completion?: string;
  created_at: string;
  updated_at: string;
  product_variants?: any;
}

@Injectable({
  providedIn: 'root'
})
export class ProductionService {
  constructor(private supabase: SupabaseService) {}

  async getProductionOrders() {
    const { data, error } = await this.supabase.client
      .from('production_orders')
      .select(`
        *,
        product_variants (
          *,
          products (*)
        )
      `)
      .order('created_at', { ascending: false });
    return { data, error };
  }

  async updateOrderStatus(orderId: string, status: string) {
    const updateData: any = { 
      status,
      updated_at: new Date().toISOString()
    };

    if (status === 'Terminado') {
      updateData.actual_completion = new Date().toISOString();
    }

    const { data, error } = await this.supabase.client
      .from('production_orders')
      .update(updateData)
      .eq('id', orderId);
    return { data, error };
  }

  async createProductionOrder(order: Partial<ProductionOrder>) {
    const { data, error } = await this.supabase.client
      .from('production_orders')
      .insert(order);
    return { data, error };
  }
}
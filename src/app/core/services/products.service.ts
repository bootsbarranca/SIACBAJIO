import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';

export interface Product {
  id: string;
  name: string;
  sku: string;
  description: string;
  base_price: number;
  image_url: string;
  category: string;
  created_at: string;
  updated_at: string;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  size: string;
  color: string;
  sku: string;
  stock_actual: number;
  stock_minimo: number;
  price: number;
  created_at: string;
  updated_at: string;
  products?: Product;
}

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  constructor(private supabase: SupabaseService) {}

  async getProducts() {
    const { data, error } = await this.supabase.client
      .from('products')
      .select('*')
      .order('name');
    return { data, error };
  }

  async getProductVariants() {
    const { data, error } = await this.supabase.client
      .from('product_variants')
      .select(`
        *,
        products (*)
      `)
      .order('stock_actual', { ascending: true });
    return { data, error };
  }

  async getProductWithVariants(productId: string) {
    const { data, error } = await this.supabase.client
      .from('products')
      .select(`
        *,
        product_variants (*)
      `)
      .eq('id', productId)
      .single();
    return { data, error };
  }

  async updateVariantStock(variantId: string, newStock: number) {
    const { data, error } = await this.supabase.client
      .from('product_variants')
      .update({ 
        stock_actual: newStock,
        updated_at: new Date().toISOString()
      })
      .eq('id', variantId);
    return { data, error };
  }
}
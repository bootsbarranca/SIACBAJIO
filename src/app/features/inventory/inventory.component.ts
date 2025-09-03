import { Component, OnInit } from '@angular/core';
import { ProductsService, ProductVariant } from '../../core/services/products.service';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.scss']
})
export class InventoryComponent implements OnInit {
  productVariants: ProductVariant[] = [];
  filteredVariants: ProductVariant[] = [];
  loading = true;
  searchTerm = '';

  constructor(private productsService: ProductsService) {}

  async ngOnInit() {
    await this.loadInventory();
  }

  async loadInventory() {
    try {
      const { data } = await this.productsService.getProductVariants();
      this.productVariants = data || [];
      this.filteredVariants = [...this.productVariants];
    } catch (error) {
      console.error('Error loading inventory:', error);
    } finally {
      this.loading = false;
    }
  }

  onSearch() {
    if (!this.searchTerm.trim()) {
      this.filteredVariants = [...this.productVariants];
      return;
    }

    this.filteredVariants = this.productVariants.filter(variant =>
      variant.products?.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      variant.sku.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      variant.size.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  isLowStock(variant: ProductVariant): boolean {
    return variant.stock_actual <= variant.stock_minimo;
  }

  getStockStatus(variant: ProductVariant): string {
    if (variant.stock_actual === 0) return 'Sin Stock';
    if (variant.stock_actual <= variant.stock_minimo) return 'Stock Bajo';
    return 'Normal';
  }

  getStockStatusClass(variant: ProductVariant): string {
    if (variant.stock_actual === 0) return 'no-stock';
    if (variant.stock_actual <= variant.stock_minimo) return 'low-stock';
    return 'normal-stock';
  }
}
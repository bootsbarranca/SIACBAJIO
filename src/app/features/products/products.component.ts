import { Component, OnInit } from '@angular/core';
import { ProductsService, Product, ProductVariant } from '../../core/services/products.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  selectedProduct: Product | null = null;
  selectedProductVariants: ProductVariant[] = [];
  showProductModal = false;
  loading = true;

  constructor(private productsService: ProductsService) {}

  async ngOnInit() {
    await this.loadProducts();
  }

  async loadProducts() {
    try {
      const { data } = await this.productsService.getProducts();
      this.products = data || [];
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      this.loading = false;
    }
  }

  async openProductModal(product: Product) {
    this.selectedProduct = product;
    try {
      const { data } = await this.productsService.getProductWithVariants(product.id);
      this.selectedProductVariants = data?.product_variants || [];
      this.showProductModal = true;
    } catch (error) {
      console.error('Error loading product variants:', error);
    }
  }

  closeProductModal() {
    this.showProductModal = false;
    this.selectedProduct = null;
    this.selectedProductVariants = [];
  }

  getVariantStockStatus(variant: ProductVariant): string {
    if (variant.stock_actual === 0) return 'Sin Stock';
    if (variant.stock_actual <= variant.stock_minimo) return 'Stock Bajo';
    return 'Normal';
  }

  getVariantStockClass(variant: ProductVariant): string {
    if (variant.stock_actual === 0) return 'no-stock';
    if (variant.stock_actual <= variant.stock_minimo) return 'low-stock';
    return 'normal-stock';
  }
}
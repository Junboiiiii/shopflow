import { Component, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  products = signal<Product[]>([]);
  categories = signal<string[]>([]);
  selectedCategory = signal<string>('all');
  searchQuery = signal<string>('');
  isLoading = signal<boolean>(true);

  filteredProducts = computed(() => {
    let result = this.products();

    if (this.selectedCategory() !== 'all') {
      result = result.filter(p => p.category === this.selectedCategory());
    }

    if (this.searchQuery().trim()) {
      const query = this.searchQuery().toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.brand?.toLowerCase().includes(query)
      );
    }

    return result;
  });

  constructor(
    private productService: ProductService,
    public cartService: CartService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe(products => {
      this.products.set(products);
      this.isLoading.set(false);
    });

    this.productService.getAllCategories().subscribe(categories => {
      this.categories.set(categories);
    });
  }

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

    onSearch(query: string): void {
    this.searchQuery.set(query);
    this.selectedCategory.set('all');
  }

  addToCart(event: Event, product: Product): void {
    event.preventDefault();
    event.stopPropagation();
    this.cartService.addToCart(product);
    this.toastService.show(`${product.title.substring(0, 30)}... added to cart!`);
  }
}
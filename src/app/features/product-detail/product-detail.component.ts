import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {
  product = signal<Product | null>(null);
  isLoading = signal<boolean>(true);
  addedToCart = signal<boolean>(false);

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    public cartService: CartService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProductById(id).subscribe(product => {
      this.product.set(product);
      this.isLoading.set(false);
    });
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.addedToCart.set(true);
    this.toastService.show(`${product.title.substring(0, 30)}... added to cart!`);
    setTimeout(() => this.addedToCart.set(false), 2000);
  }

  getStars(rate: number): number[] {
    return Array(Math.round(rate)).fill(0);
  }
}
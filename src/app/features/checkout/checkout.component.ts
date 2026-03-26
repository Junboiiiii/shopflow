import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { PaymentMethod } from '../../models/payment-method.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent {
  checkoutForm: FormGroup;
  isSubmitted = signal<boolean>(false);
  isOrderPlaced = signal<boolean>(false);
  selectedPayment = signal<string>('visa');

  paymentMethods: PaymentMethod[] = [
    { id: 'duitnow', name: 'DuitNow', icon: 'assets/icons/duitnow.png', type: 'online' },
    { id: 'visa', name: 'Visa / Mastercard', icon: 'assets/icons/visa.png', type: 'card' },
    { id: 'shopflow', name: 'ShopFlow Credit', icon: 'assets/icons/shopflow.png', type: 'credit' },
    { id: 'applepay', name: 'Apple Pay', icon: 'assets/icons/applepay.png', type: 'digital' }
  ];

  constructor(
    private fb: FormBuilder,
    public cartService: CartService,
    private router: Router,
    private toastService: ToastService
  ) {
    this.checkoutForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      city: ['', Validators.required],
      zipCode: ['', [Validators.required, Validators.pattern('^[0-9]{5}$')]],
      cardNumber: ['', [Validators.required, Validators.pattern('^[0-9]{16}$')]],
      expiryDate: ['', [Validators.required, Validators.pattern('^(0[1-9]|1[0-2])\\/[0-9]{2}$')]],
      cvv: ['', [Validators.required, Validators.pattern('^[0-9]{3}$')]]
    });
  }

  get f() {
    return this.checkoutForm.controls;
  }

  selectPayment(id: string): void {
    this.selectedPayment.set(id);
  }

  isCardPayment(): boolean {
    return this.selectedPayment() === 'visa';
  }

  onSubmit(): void {
    this.isSubmitted.set(true);

    if (this.isCardPayment()) {
      const cardControls = ['cardNumber', 'expiryDate', 'cvv'];
      const personalControls = ['fullName', 'email', 'address', 'city', 'zipCode'];

      const hasPersonalErrors = personalControls.some(
        control => this.checkoutForm.get(control)?.invalid
      );

      const hasCardErrors = cardControls.some(
        control => this.checkoutForm.get(control)?.invalid
      );

      if (hasPersonalErrors || hasCardErrors) return;
    } else {
      const personalControls = ['fullName', 'email', 'address', 'city', 'zipCode'];
      const hasPersonalErrors = personalControls.some(
        control => this.checkoutForm.get(control)?.invalid
      );
      if (hasPersonalErrors) return;
    }

    this.isOrderPlaced.set(true);
    this.toastService.show('Order placed successfully!', 'success');
    this.cartService.clearCart();
    setTimeout(() => this.router.navigate(['/']), 3000);
  }
}
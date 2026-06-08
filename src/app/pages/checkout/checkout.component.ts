import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ApiOrderService } from '../../services/api-order.service';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, CurrencyPipe, FooterComponent],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent {
  submitted = false;
  orderPlaced = false;
  isLoading = false;
  errorMessage = '';

  checkoutForm = this.fb.group({
    customerName: ['', [Validators.required, Validators.minLength(3)]],
    address: ['', [Validators.required]],
    mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]]
  });

  constructor(
    private fb: FormBuilder,
    public cartService: CartService,
    private apiOrderService: ApiOrderService,
    private router: Router
  ) {}

  get f() {
    return this.checkoutForm.controls;
  }

  placeOrder(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.checkoutForm.invalid || this.cartService.getItems().length === 0) {
      return;
    }

    this.isLoading = true;
    const formValue = this.checkoutForm.value;
    const cartItems = this.cartService.getItems();

    const orderData = {
      customerName: formValue.customerName!,
      address: formValue.address!,
      mobile: formValue.mobile!,
      items: cartItems.map(item => ({
        product: String(item.product.id),
        quantity: item.quantity
      })),
      total: this.cartService.getTotal()
    };

    this.apiOrderService.createOrder(orderData).subscribe({
      next: (order) => {
        this.isLoading = false;
        this.orderPlaced = true;
        this.cartService.clearCart();
        this.checkoutForm.reset();
        this.submitted = false;
        
        // Redirect to products after 3 seconds
        setTimeout(() => {
          this.router.navigate(['/products']);
        }, 3000);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Failed to place order. Please try again.';
        console.error('Error placing order:', error);
      }
    });
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { Buy } from '../models/buy';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {

  cartItems: Buy[] = [];

  constructor(private cs: CartService, private router: Router) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.cs.getAll().subscribe(
      (data: Buy[]) => {
        this.cartItems = data;
      },
      (error) => {
        console.error('Error loading cart:', error);
      }
    );
  }

  deleteItem(id?: number): void {
    if (!id) return;

    if (confirm('Are you sure you want to remove this item?')) {
      this.cs.delete(id).subscribe(
        () => {
          alert('Item removed!');
          this.loadCart();
        },
        (error) => {
          console.error('Delete failed:', error);
        }
      );
    }
  }

  checkout(): void {
    alert('Checkout successful!');
    this.router.navigate(['/home']);
  }
}

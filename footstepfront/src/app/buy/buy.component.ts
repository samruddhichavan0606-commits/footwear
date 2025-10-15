import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { BuyService } from '../services/buy.service';
import { Buy } from '../models/buy';

@Component({
  selector: 'app-buy',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './buy.component.html',
  styleUrls: ['./buy.component.css']
})
export class BuyComponent {
  productname = '';
  bdm: Buy = new Buy();

  constructor(
    private route: ActivatedRoute,
    private bs: BuyService,
    private router: Router
  ) {
    // Get product name from route parameter
    this.productname = this.route.snapshot.params['productname'];
  }

  submitdata() {
    // Assign product details
    this.bdm.productname = this.productname;
    this.bdm.emailid = localStorage.getItem('semailid') || '';
    this.bdm.price = localStorage.getItem('sprice') || '';

    // Convert to numbers
    this.bdm.size = Number(this.bdm.size);
    this.bdm.quantity = Number(this.bdm.quantity);

    // Call backend API
    this.bs.add(this.bdm).subscribe({
      next: (data) => {
        if (data) {
          alert('Ordered successfully!');
          this.router.navigate(['/cart']);
        }
      },
      error: (err) => {
        console.error('Error:', err);
        alert('Order failed. Please try again.');
      },
    });
  }
}

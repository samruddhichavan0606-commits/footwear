import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../models/product';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-updateproduct',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './updateproduct.component.html',
  styleUrl: './updateproduct.component.css'
})
export class UpdateproductComponent implements OnInit {
  pro: Product = new Product()
  constructor(private route: ActivatedRoute, private ps: ProductService) {
    this.pro.productid = route.snapshot.params["productid"]
  }
  ngOnInit(): void {
    this.ps.search(this.pro.productid).subscribe(data => {
      if (data != null)
        this.pro = data
    })
  }
  submitdata() {
    {
      this.ps.update(this.pro.productid, this.pro).subscribe(data => {
        if (data != null) {
          alert('Product updated sucessfully')
        }
      })
    }
  }
}

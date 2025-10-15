import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { CommonModule } from '@angular/common';
import { ProductService } from '../services/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']

})
export class ProductComponent implements OnInit {
  parr: Product[] = []
  semailid = localStorage.getItem('semailid')
  constructor(private ps: ProductService, private router: Router) {

  }
  ngOnInit(): void {
    this.ps.getAll().subscribe(data => {
      if (data.length > 0) {
        this.parr = data
        console.log(this.parr)
      }
    })
  }
  viewpro(pname: any) {
    this.router.navigate(["/buy", pname])
  }
 

  showproducts(pname: any) {
    this.ps.getAll().subscribe(data => {
      if (data.length > 0) {
        this.parr = data
        this.parr = this.parr.filter(p => p.productname.toLowerCase().includes(pname.toLowerCase()))
      }
    })
  }

}




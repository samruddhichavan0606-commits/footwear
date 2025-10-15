import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-addproduct',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './addproduct.component.html',
  styleUrl: './addproduct.component.css'
})
export class AddproductComponent implements OnInit{
  pro: Product = new Product()
  parr:Product[]=[]
  constructor(private pr: ProductService,private router:Router) {

  }
  ngOnInit(): void {
    this.getproduct()
  }
  submitdata() {
    this.pr.add(this.pro).subscribe(data => {
      if (data != null)
        alert("product added succesfully")
    }

    )
  }
  delproduct(productid:any)
  {
    this.pr.delete(productid).subscribe(data=>{
      alert("Product deleted")
      this.getproduct()
    })
  }
  getproduct()
  {
     this.pr.getAll().subscribe(data=>{
      if(data.length>0)
        this.parr=data
    })
  }
  updateproduct(productid:any){
    this.router.navigate(["/upproduct",productid])
  }
}

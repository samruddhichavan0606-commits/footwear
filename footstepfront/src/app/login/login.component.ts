import { Component } from '@angular/core';
import { Register } from '../models/register';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RegisterService } from '../services/register.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  ref: Register = new Register()
  constructor(private rs: RegisterService, private router: Router) { }
  submitdata() {
    this.rs.login(this.ref.emailid, this.ref.password).subscribe(data => {
      if (data.length > 0) {
        alert("Login is Successful")
        localStorage.setItem("semailid", this.ref.emailid)
        localStorage.setItem("sname", data[0].name)

        this.router.navigate(["/"])
      } else {
        alert("Invalid Emailid or Password")
      }
    }
    )
  }
}

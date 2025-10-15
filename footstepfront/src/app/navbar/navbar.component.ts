import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  userType: string = 'guest'; // or 'user' depending on logic

  constructor(private router: Router) {

  }
  ngOnInit(): void {
    this.router.events.subscribe((value: any) => {
      if (value.url) {
        var semailid = localStorage.getItem("semailid")
        if (semailid != null) {
          this.userType = "user"
        }
        else {
          var aemailid = localStorage.getItem("aemailid")
          if (aemailid != null) {
            this.userType = "admin"
          }
          else {

            this.userType = "guest"
          }
        }
      }
    })
  }
  slogout() {
    localStorage.removeItem("semailid")
    this.router.navigate(["/login"])
  }
  alogout() {
    localStorage.removeItem("aemailid")
    this.router.navigate(["/alogin"])
  }
}

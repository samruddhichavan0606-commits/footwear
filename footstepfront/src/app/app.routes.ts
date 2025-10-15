import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { BuyComponent } from './buy/buy.component';
import { CartComponent } from './cart/cart.component';
import { ProductComponent } from './product/product.component';
import { RegisterComponent } from './register/register.component';
import { AdminloginComponent } from './adminlogin/adminlogin.component';
import { AddproductComponent } from './addproduct/addproduct.component';
import { ViewregistersComponent } from './viewregisters/viewregisters.component';
import { SneakersComponent } from './sneakers/sneakers.component';
import { FormalsComponent } from './formals/formals.component';
import { SandalsComponent } from './sandals/sandals.component';
import { BootsComponent } from './boots/boots.component';
import { LoginComponent } from './login/login.component';
import { ViewallproductComponent } from './viewallproduct/viewallproduct.component';
import { UpdateproductComponent } from './updateproduct/updateproduct.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'buy/:productname', component: BuyComponent },
    { path: 'cart', component: CartComponent },
    { path: 'product', component: ProductComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'adminlogin', component: AdminloginComponent },
    { path: 'addproduct', component: AddproductComponent },
    { path: 'viewregisters', component: ViewregistersComponent },
    { path: 'sneakers', component: SneakersComponent },
    { path: 'formals', component: FormalsComponent },
    { path: 'sandals', component: SandalsComponent },
    { path: 'boots', component: BootsComponent },
    { path: 'login', component: LoginComponent },
    { path: 'viewpro', component: ViewallproductComponent },
    { path: 'upproduct/:productid', component: UpdateproductComponent },

];

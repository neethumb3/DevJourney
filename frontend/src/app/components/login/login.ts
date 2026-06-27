import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  username = '';
  password = '';

  constructor(private router: Router) {}

  login() {

    if (this.username === '' || this.password === '') {

      alert("Please enter Username and Password");

      return;

    }

    this.router.navigate(['/dashboard']);

  }

}
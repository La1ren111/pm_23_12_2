import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  template: `
    <div style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; display: flex; justify-content: center; align-items: center; background: #333; z-index: 1000;">
      <div style="background: white; padding: 40px; border-radius: 8px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); text-align: center; width: 300px;">
        <h2 style="color: #333; font-weight: 800; margin-bottom: 20px;">ВХІД</h2>
        <input type="text" id="user" placeholder="Логін" class="form-control mb-3">
        <input type="password" id="pass" placeholder="Пароль" class="form-control mb-3">
        <button (click)="login()" class="btn w-100" style="background: #00bcd4; color: white; font-weight: bold;">УВІЙТИ</button>
      </div>
    </div>
  `
})
export class LoginComponent {
  router = inject(Router);
  login() {
    const user = (document.getElementById('user') as HTMLInputElement).value;
    const pass = (document.getElementById('pass') as HTMLInputElement).value;
    if (user === 'admin' && pass === '1234') {
      localStorage.setItem('isLoggedIn', 'true');
      this.router.navigate(['/resume']);
    } else {
      alert('Неправильний логін або пароль!');
    }
  }
}

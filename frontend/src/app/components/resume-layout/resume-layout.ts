import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
// ВИПРАВЛЕНО: прибрали слово Component з назв
import { LeftSection } from '../left-section/left-section';
import { RightSection } from '../right-section/right-section';

@Component({
  selector: 'app-resume-layout',
  standalone: true,
  // ВИПРАВЛЕНО: тут теж тільки LeftSection та RightSection
  imports: [LeftSection, RightSection],
  templateUrl: './resume-layout.html',
  styleUrl: './resume-layout.scss'
})
export class ResumeLayoutComponent {
  router = inject(Router);

  logout() {
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/login']);
  }
}

import { Component } from '@angular/core';
import { ResumeLayout } from './components/resume-layout/resume-layout';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ResumeLayout], // залишили тільки наш макет
  template: `<app-resume-layout></app-resume-layout>`,
  styleUrl: './app.scss'
})
export class App { // Змінили назву з AppComponent на App
  title = 'frontend';
}

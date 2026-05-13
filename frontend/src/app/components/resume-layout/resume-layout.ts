import { Component } from '@angular/core';
import { LeftSection } from '../left-section/left-section';
import { RightSection } from '../right-section/right-section';

@Component({
  selector: 'app-resume-layout',
  standalone: true,
  imports: [LeftSection, RightSection],
  templateUrl: './resume-layout.html',
  styleUrl: './resume-layout.scss'
})
export class ResumeLayout {}

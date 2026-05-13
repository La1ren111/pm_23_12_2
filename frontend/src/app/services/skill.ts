import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Описуємо, як виглядає одна навичка
export interface Skill {
  id: number;
  name: string;
  rating: number;
}

@Injectable({ providedIn: 'root' })
export class SkillService {
  private apiUrl = 'http://localhost:3000/api/skills';

  constructor(private http: HttpClient) {}

  // Отримання навичок з сервера
  getSkills(): Observable<Skill[]> {
    return this.http.get<Skill[]>(this.apiUrl);
  }

  // Оновлення навичок (знадобиться для форми)
  updateSkills(skills: Skill[]): Observable<any> {
    return this.http.post(this.apiUrl, skills);
  }
}

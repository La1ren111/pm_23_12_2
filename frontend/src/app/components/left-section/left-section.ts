import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { SkillService, Skill } from '../../services/skill';

@Component({
  selector: 'app-left-section',
  standalone: true,
  imports: [ReactiveFormsModule], // Підключили роботу з формами
  templateUrl: './left-section.html',
  styleUrl: './left-section.scss'
})
export class LeftSection implements OnInit {
  skillsList: Skill[] = [];

  // Створюємо реактивну форму з валідацією
  skillForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(2)]),
    rating: new FormControl(5, [Validators.required, Validators.min(1), Validators.max(5)])
  });

  constructor(private skillService: SkillService) {}

  ngOnInit() {
    this.skillService.getSkills().subscribe((data: Skill[]) => {
      this.skillsList = data;
    });
  }

  getStarsArray(): number[] {
    return [1, 2, 3, 4, 5];
  }

  // Метод, який спрацьовує при натисканні "Додати"
  onSubmit() {
    if (this.skillForm.valid) {
      const newSkill: Skill = {
        id: Date.now(), // Генеруємо унікальний ID
        name: this.skillForm.value.name!,
        rating: Number(this.skillForm.value.rating!)
      };

      const updatedList = [...this.skillsList, newSkill];

      // Відправляємо на сервер
      this.skillService.updateSkills(updatedList).subscribe(() => {
        this.skillsList = updatedList; // Оновлюємо список на екрані
        this.skillForm.reset({ name: '', rating: 5 }); // Очищаємо форму
      });
    }
  }
}

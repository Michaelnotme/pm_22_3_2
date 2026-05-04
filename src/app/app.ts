// src/app/app.ts
import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar';
import { About } from './components/about/about';
import { Experience } from './components/experience/experience';
import { Skills } from './components/skills/skills';
import { Extras } from './components/extras/extras';
import { ResumeService } from './services/resume.service'; // Імпортуємо сервіс

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, About, Experience, Skills, Extras],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  resumeData = signal<any>(null);
  errorMessage = signal(''); // Сигнал для збереження тексту помилки
  successMessage = signal('');

  constructor(private resumeService: ResumeService) {}

  ngOnInit() {
    this.fetchData();
  }

  fetchData() {
    console.log('Відправляємо запит на сервер...'); // Перевіряємо, чи функція взагалі запускається

    this.resumeService.getResumeData().subscribe({
      next: (data) => {
        console.log('Ура, дані прийшли з сервера:', data); // Дивимось, що всередині
        this.resumeData.set(data);
      },
      error: (err) => {
        console.error('Помилка при отриманні:', err);
        this.errorMessage.set(err.message);
      }
    });
  }
  saveData() {
    const currentData = this.resumeData();
    if (!currentData) return;

    const updatedData = {
      ...currentData,
      firstName: currentData.firstName + '*'
    };

    console.log('Відправляємо POST-запит на сервер...');

    this.resumeService.updateResumeData(updatedData).subscribe({
      next: (response) => {
        // Оновлюємо дані на екрані
        this.resumeData.set(updatedData);
        // Показуємо повідомлення про успіх
        this.successMessage.set('Дані успішно збережено на сервері!');
        this.errorMessage.set(''); // Очищаємо помилки, якщо були

        // Ховаємо повідомлення про успіх через 3 секунди
        setTimeout(() => this.successMessage.set(''), 3000);
      },
      error: (err) => {
        console.error('Помилка POST:', err);
        this.errorMessage.set('Не вдалося зберегти дані на сервер.');
        this.successMessage.set('');
      }
    });
  }
  onSectionToggled(section: string) {
    console.log(`${section} toggled`);
  }
}

import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar';
import { About } from '../about/about';
import { Experience } from '../experience/experience';
import { Skills } from '../skills/skills';
import { Extras } from '../extras/extras';
import { ResumeService } from '../../services/resume.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [CommonModule, SidebarComponent, About, Experience, Skills, Extras],
  templateUrl: './resume.html',
  styleUrls: ['./resume.scss'],
})
export class ResumeComponent implements OnInit {
  resumeData = signal<any>(null);
  errorMessage = signal('');

  // 3. ДОДАЄМО СЕРВІСИ В КОНСТРУКТОР
  constructor(
    private resumeService: ResumeService,
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.resumeService.getResumeData().subscribe({
      next: (data) => this.resumeData.set(data),
      error: (err) => this.errorMessage.set(err.message),
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  onSectionToggled(section: string) {
    console.log(`${section} toggled`);
  }
}

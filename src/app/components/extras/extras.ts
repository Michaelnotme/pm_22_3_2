import { Component, EventEmitter, Input, Output, signal } from '@angular/core';

@Component({
  selector: 'app-extras',
  standalone: true,
  imports: [],
  templateUrl: './extras.html',
  styleUrl: './extras.scss',
})
export class Extras {
  @Input() language: any[] = [];
  @Input() hobbies: any[] = [];

  @Output() toggled = new EventEmitter<void>();

  isLanguagesCollapsed = signal(false);
  isHobbiesCollapsed = signal(false);

  toggleLanguages() {
    this.isLanguagesCollapsed.set(!this.isLanguagesCollapsed());
    this.toggled.emit();
  }

  toggleHobbies() {
    this.isHobbiesCollapsed.set(!this.isHobbiesCollapsed());
    this.toggled.emit();
  }
}

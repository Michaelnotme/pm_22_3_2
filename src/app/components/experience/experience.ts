import { Component, signal, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  @Input() jobs: any[] = [];

  @Output() toggled = new EventEmitter<void>();

  isCollapsed = signal(false);

  toggle() {
    this.isCollapsed.set(!this.isCollapsed());
    this.toggled.emit();
  }
}

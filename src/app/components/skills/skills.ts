import { Component, signal, Input, Output, EventEmitter } from '@angular/core';


@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  @Input() skills: any[] = [];
  @Output() toggled = new EventEmitter<void>();

  isCollapsed = signal(false);
  toggle() {
    this.isCollapsed.set(!this.isCollapsed());
    this.toggled.emit();
}
}

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="user-card">
      <strong>{{ user.name }}</strong> - {{ user.email }}
      <button (click)="onToggle()">
        {{ user.active ? 'Deactivate' : 'Activate' }}
      </button>
    </div>
  `,
  styles: [`
    .user-card {
      margin: .5rem 0; padding: .5rem;
      border: 1px solid #ccc; border-radius: 6px;
    }
  `]
})
export class ChildComponent {
  @Input() user!: User;
  @Output() toggle = new EventEmitter<number>();

  onToggle() {
    this.toggle.emit(this.user.id);
  }
}
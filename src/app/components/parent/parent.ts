import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';
import { ChildComponent } from '../child/child';

@Component({
    selector: 'app-parent',
    standalone: true,
    imports: [CommonModule, ChildComponent],
    template: `
    <h2>Users</h2>
    <ul>
      <li *ngFor="let user of users$ | async">
        <app-child [user]="user" (toggle)="onToggle($event)"></app-child>
      </li>
    </ul>
  `
})
export class ParentComponent implements OnInit {
    users$!: Observable<User[]>;

    constructor(private userService: UserService) { }

    ngOnInit(): void {
        this.users$ = this.userService.users$;
        this.userService.fetchUsers().subscribe();
    }

    onToggle(id: number) {
        this.userService.toggleUser(id);
    }
}
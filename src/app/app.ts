import { Component } from '@angular/core';
import { ParentComponent } from './components/parent/parent';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ParentComponent],
  template: `<app-parent></app-parent>`
})
export class AppComponent { }
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  totalEmployees = signal(120);

  activeEmployees = signal(108);

  departments = signal(5);

  pendingLeaves = signal(12);
}

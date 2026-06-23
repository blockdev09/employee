import { Routes } from '@angular/router';
import { AdminLayout } from './layout/admin-layout/admin-layout';
import { Dashboard } from './features/dashboard/pages/dashboard/dashboard';
import { Employees } from './features/dashboard/pages/employees/employees';
import { Departments } from './features/dashboard/pages/departments/departments';
import { Leaves } from './features/dashboard/pages/leaves/leaves';

export const routes: Routes = [
  {
    path: '',
    component: AdminLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        component: Dashboard,
      },
      {
        path: 'employees',
        component: Employees,
      },
      {
        path: 'departments',
        component: Departments,
      },
      {
        path: 'leaves',
        component: Leaves,
      },
    ],
  },
];

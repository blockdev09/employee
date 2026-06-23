import { Injectable, signal } from '@angular/core';
import { EmployeeInterface } from '../interface/employee-interface';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  // employees = signal<EmployeeInterface[]>([
  //   {
  //     id: '1',
  //     name: 'Devansh Juwar',
  //     email: 'devansh@gmail.com',
  //     phone: '9876543210',
  //     department: 'Engineering',
  //     designation: 'Frontend Developer',
  //     joiningDate: '2025-01-10',
  //     status: 'Active',
  //   },
  //   {
  //     id: '2',
  //     name: 'Rahul Sharma',
  //     email: 'rahul@gmail.com',
  //     phone: '9876543211',
  //     department: 'HR',
  //     designation: 'Recruiter',
  //     joiningDate: '2025-02-15',
  //     status: 'Active',
  //   },
  // ]);
  employees = signal<EmployeeInterface[]>([]);
  constructor() {
    const storedEmployees = localStorage.getItem('employees');
    if (storedEmployees) {
      this.employees.set(JSON.parse(storedEmployees));
    }
  }
  addEmployee(employee: EmployeeInterface) {
    this.employees.update((employees) => [
      ...employees,
      {
        ...employee,
        id: crypto.randomUUID(),
      },
    ]);
    localStorage.setItem('employees', JSON.stringify(this.employees()));
  }
  editEmployee(employee: EmployeeInterface) {
    this.employees.update((employees) =>
      employees.map((emp) => (emp.id === employee.id ? employee : emp)),
    );
    localStorage.setItem('employees', JSON.stringify(this.employees()));
  }
  deleteEmployee(id: string) {
    this.employees.update((employees) => employees.filter((emp) => emp.id !== id));
    localStorage.setItem('employees', JSON.stringify(this.employees()));
  }
}

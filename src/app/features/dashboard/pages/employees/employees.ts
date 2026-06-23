import { Component, inject } from '@angular/core';
import { EmployeeService } from '../../../../services/employee-service';
import { Dialog } from '@angular/cdk/dialog';
import { AddEmployee } from '../../../../modals/add-employee/add-employee';
import { DeleteEmployee } from '../../../../modals/delete-employee/delete-employee';
import { EmployeeInterface } from '../../../../interface/employee-interface';

@Component({
  selector: 'app-employees',
  imports: [],
  templateUrl: './employees.html',
  styleUrl: './employees.scss',
})
export class Employees {
  readonly employeeService = inject(EmployeeService);
  readonly dialog = inject(Dialog);
  openAddEmployeeModal() {
    const dialogRef = this.dialog.open(AddEmployee);
    dialogRef.closed.subscribe((result: any) => {
      if (!result) {
        return;
      }
      console.log(result);
      this.employeeService.addEmployee(result);
    });
  }
  openDeleteEmployeeModal(employeeId: string) {
    const dialogRef = this.dialog.open(DeleteEmployee);
    dialogRef.closed.subscribe((result: any) => {
      if (!result) {
        return;
      }
      console.log(result);
      this.employeeService.deleteEmployee(employeeId);
    });
  }
  openEditModal(employee: EmployeeInterface) {
    const dialogRef = this.dialog.open(AddEmployee, {
      data: employee,
    });
    dialogRef.closed.subscribe((result: any) => {
      if (!result) {
        return;
      }
      console.log(result);
    });
  }
}

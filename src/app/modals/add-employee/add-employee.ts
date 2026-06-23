import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, inject, OnInit, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';

@Component({
  selector: 'app-add-employee',
  imports: [FormField],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.scss',
})
export class AddEmployee implements OnInit {
  readonly dialogRef = inject(DialogRef);
  readonly employee = inject(DIALOG_DATA, {
    optional: true,
  });
  employeeModel = signal({
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    joiningDate: '',
    status: 'Active',
  });

  employeeForm = form(this.employeeModel, (path) => {
    required(path.name, {
      message: 'Name is required',
    });

    required(path.email, {
      message: 'Email is required',
    });

    required(path.phone, {
      message: 'Phone is required',
    });

    required(path.department, {
      message: 'Department is required',
    });

    required(path.designation, {
      message: 'Designation is required',
    });
  });

  ngOnInit(): void {
    if (!this.employee) {
      return;
    }
    this.employeeModel.set({
      name: this.employee.name,
      email: this.employee.email,
      phone: this.employee.phone,
      department: this.employee.department,
      designation: this.employee.designation,
      joiningDate: this.employee.joiningDate,
      status: this.employee.status,
    });
  }

  closeDialog() {
    this.dialogRef.close();
  }
  saveEmployee(e: Event) {
    e.preventDefault();
    this.dialogRef.close({
      ...this.employeeModel(),
      id: this.employee.id,
    });
  }
}

import { DialogRef } from '@angular/cdk/dialog';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-delete-employee',
  imports: [],
  templateUrl: './delete-employee.html',
  styleUrl: './delete-employee.scss',
})
export class DeleteEmployee {
  readonly dialogRef = inject(DialogRef);
  confirmDelete() {
    this.dialogRef.close(true);
  }
  cancelDelete() {
    this.dialogRef.close();
  }
}

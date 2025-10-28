import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { RisksService } from '../services/risks.service';
 import Swal from 'sweetalert2'
import {  FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Risk, CreateRisks } from '../models/risk.model';
@Component({
  selector: 'app-create-risk-dialog',
  templateUrl: './create-risk-dialog.component.html',
  styleUrls: ['./create-risk-dialog.component.css']
})
export class CreateRiskDialogComponent {
 riskForm: FormGroup;
   Swal = Swal;

  severities = ['High', 'Medium', 'Low'];
  owners = ['Project Manager', 'Finance', 'Security Team', 'Development', 'Databases'];
  projects = [
    { id: 1, name: 'LMIS' },
    { id: 2, name: 'HR System' }
  ];


   constructor(
    private fb: FormBuilder,
    private riskService: RisksService,
    public dialogRef: MatDialogRef<CreateRiskDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  )  {
    this.riskForm = this.fb.group({
      description: ['', Validators.required],
      severity: ['', Validators.required],
      owner: ['', Validators.required],
      project: ['', Validators.required],
      mitigationPlan: ['', Validators.required]
    });
  }


  onSubmit(): void {
    if (this.riskForm.valid) {
      const formValue = this.riskForm.value;
      const newRisk: CreateRisks = {
        description: formValue.description,
        severity: formValue.severity,
        owner: formValue.owner,
        dateRaised: new Date().toISOString().split('T')[0],
        mitigationPlan: formValue.mitigationPlan,
        project: { id: formValue.project }

   
      }
         Swal.fire({
        icon: 'success',
        title: 'Risk Created',
        text: 'The risk has been successfully saved!'
      });;

      this.riskService.createRisk(newRisk).subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => console.error('Error creating risk', err)
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
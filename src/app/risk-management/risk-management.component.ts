import { Component } from '@angular/core';
import { Risk } from '../models/risk.model';
import { RisksService } from '../services/risks.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { CreateRiskDialogComponent } from '../create-risk-dialog/create-risk-dialog.component';

@Component({
  selector: 'app-risk-management',
  templateUrl: './risk-management.component.html',
  styleUrls: ['./risk-management.component.css']
})
export class RiskManagementComponent {
displayColumns: string[] = ['id', 'project', 'description', 'severity', 'dateRaised', 'owner', 'mitigationPlan', 'action'];
  dataSource = new MatTableDataSource<Risk>([]);
 pagedData: Risk[] = [];  // Data for current page

   // Pagination
  currentPage = 1;
  itemsPerPage = 5;
  totalPages = 0;

 riskCount: number = 0;

  constructor(private riskService: RisksService,
    private dialog: MatDialog  ) {}

  
  ngOnInit(): void {
    this.riskService.getAllRisks().subscribe((data: any[]) => {
      this.dataSource.data = data;  // ✅ Must be an ARRAY not a single object
      console.log("Received risks:", data);
    });

    this.totalPages = Math.ceil(this.dataSource.data.length / this.itemsPerPage);
    this.setPage(1);

       this.riskService.countRisks().subscribe({
      next: (count) => this.riskCount = count,
      error: (err) => console.error('Error fetching risk count', err)
    });
  }
  // loadRisks() {
  //   this.riskService.getAllRisks().subscribe((data) => {
  //     this.dataSource.data = data;
  //   });
  // }

openCreateRiskDialog() {
  const dialogRef = this.dialog.open(CreateRiskDialogComponent, {
    width: '500px'
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      // Refresh table or show success message
    }
  });
}
  editRisk(risk: Risk) {
    console.log('Editing risk:', risk);
  }

  // deleteRisk(id?: number) {
  //   this.riskService.deleteRisk(id!).subscribe(() => this.loadRisks());
  // }

  
  setPage(page: number) {
    if (page < 1) page = 1;
    if (page > this.totalPages) page = this.totalPages;
    this.currentPage = page;

    const startIndex = (page - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.pagedData = this.dataSource.data.slice(startIndex, endIndex);
  }

  nextPage() {
    this.setPage(this.currentPage + 1);
  }

  prevPage() {
    this.setPage(this.currentPage - 1);
  }
} 
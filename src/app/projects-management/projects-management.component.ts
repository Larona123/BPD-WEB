import { Component } from '@angular/core';
import { ProjectService } from '../services/projects.service';
import { MatTableDataSource } from '@angular/material/table';
import { Project } from '../models/risk.model';
@Component({
  selector: 'app-projects-management',
  templateUrl: './projects-management.component.html',
  styleUrls: ['./projects-management.component.css']
})
export class ProjectsManagementComponent {
dataSource = new MatTableDataSource<Project>();

taskCount: any;
openCreateTaskDialog() {
throw new Error('Method not implemented.');
}
 
nextPage() {
throw new Error('Method not implemented.');
}
totalPages: any;
prevPage() {
throw new Error('Method not implemented.');
}
setPage(arg0: number) {
throw new Error('Method not implemented.');
}
currentPage: any;
   projects: any[] = [];
  filteredProjects: any[] = [];
  searchText: string = '';

  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects() {
    this.projectService.getProjects().subscribe({
      next: (data) => {
        this.projects = data;
        this.filteredProjects = data;
        console.log('Projects loaded:', data);
      },
      error: (err) => console.error('Error fetching projects:', err)
    });
  }

  filterProjects() {
    const query = this.searchText.toLowerCase();
    this.filteredProjects = this.projects.filter(p =>
      p.name.toLowerCase().includes(query)
    );
  }

  /** 🔹 Determine project status based on risk severity */
  getStatus(project: any): string {
    const risks = project.risks || [];
    if (risks.some((r: any) => r.severity === 'High')) return 'Delayed';
    if (risks.some((r: any) => r.severity === 'Medium')) return 'Ongoing';
    if (risks.length === 0) return 'Completed';
    return 'On Track';
  }

  /** 🔹 Determine progress percentage (optional logic for visualization) */
  getProgress(project: any): number {
    const risks = project.risks.length;
    if (risks === 0) return 100;
    if (risks < 3) return 80;
    if (risks < 5) return 60;
    return 40;
  }

  /** 🔹 Badge styling for status */
  getBadgeClass(status: string): string {
    switch (status) {
      case 'Completed': return 'badge bg-success';
      case 'Ongoing': return 'badge bg-warning text-dark';
      case 'Delayed': return 'badge bg-danger';
      case 'On Track': return 'badge bg-primary';
      default: return 'badge bg-secondary';
    }
  }

  /** 🔹 Status icons */
  getStatusIcon(status: string): string {
    switch (status) {
      case 'Completed': return 'bi bi-check-circle-fill';
      case 'Ongoing': return 'bi bi-hourglass-split';
      case 'Delayed': return 'bi bi-exclamation-triangle-fill';
      case 'On Track': return 'bi bi-rocket-takeoff-fill';
      default: return 'bi bi-question-circle';
    }
  }

  /** 🔹 Choose progress bar color dynamically */
  getProgressBarClass(project: any): string {
    const highRisks = project.risks.filter((r: any) => r.severity === 'High').length;
    const mediumRisks = project.risks.filter((r: any) => r.severity === 'Medium').length;

    if (highRisks > 0) return 'bg-danger';
    if (mediumRisks > 0) return 'bg-warning';
    if (project.risks.length === 0) return 'bg-success';
    return 'bg-primary';
  }

  applyFilter(event: Event) {
  const filterValue = (event.target as HTMLInputElement).value;
  this.dataSource.filter = filterValue.trim().toLowerCase();
}
}
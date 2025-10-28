import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../services/projects.service';
import { Project } from '../models/project';
import { ChartData, ChartOptions } from 'chart.js';

@Component({
  selector: 'app-resource-management',
  templateUrl: './resource-management.component.html',
  styleUrls: ['./resource-management.component.css']
})
export class ResourceManagementComponent implements OnInit {

  projects: Project[] = [];
  resourcesForTable: any[] = [];

  // Doughnut chart
  chartData: ChartData<'doughnut'> = {
    labels: [],
    datasets: [{ data: [], backgroundColor: [] }]
  };
  chartOptions: ChartOptions<'doughnut'> = { responsive: true };

  constructor(private projectService: ProjectService) { }

  ngOnInit(): void {
    this.loadProjects();
     
  }

  loadProjects() {
    this.projectService.getProjects().subscribe(data => {
      this.projects = data;

      // Flatten resources for table
      this.resourcesForTable = [];
      this.projects.forEach(project => {
        project.resources.forEach(res => {
          this.resourcesForTable.push({
            id: res.id,
            project: { name: project.name, description: project.description },
            name: res.name,
            type: res.type,
            cost: res.cost
            
          });
        });
      });
 console.log('Projects loaded:', this.resourcesForTable);
     this.updateChart();
    
    });
  }



   updateChart() {
    const typeCount: Record<string, number> = {};
    this.resourcesForTable.forEach(res => {
      typeCount[res.type] = (typeCount[res.type] || 0) + 1;
    });

    this.chartData.labels = Object.keys(typeCount).map(type =>
      type === 'Resource' ? 'Personnel'   :
      type === 'Equipment' ? 'Equipment' :
      type === 'Software'  ? 'Software'  :
      type === 'Other'     ? 'Other'     : type
    );
    this.chartData.datasets[0].data = Object.values(typeCount);
    this.chartData.datasets[0].backgroundColor = ['#42A5F5', '#66BB6A', '#FFA726', '#AB47BC'];
  }
}

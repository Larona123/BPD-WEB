import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { LoginComponent } from './login/login.component';
import { ProjectsManagementComponent } from './projects-management/projects-management.component';
import { ResourceManagementComponent } from './resource-management/resource-management.component';
import { TaskManagementComponent } from './task-management/task-management.component';
import { BudgetManagementComponent } from './budget-management/budget-management.component';
import { RiskManagementComponent } from './risk-management/risk-management.component';
//import { IssueManagementComponent } from './issue-management/issue-management.component'; 
export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: LayoutComponent,
    children: [
    //  { path: 'dashboard', component: DashboardComponent },
       
      
        { path: 'projects-management', component: ProjectsManagementComponent },
       { path: 'resource-management', component: ResourceManagementComponent },
       { path: 'task-management', component: TaskManagementComponent },
       { path: 'budget-management', component: BudgetManagementComponent },
       { path: 'risk-management', component: RiskManagementComponent },
       //{ path: 'issue-management', component: IssueManagementComponent },
    ]
  },
  { path: '**', redirectTo: 'projects-management' }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

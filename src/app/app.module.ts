import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
 import { LayoutComponent } from './layout/layout.component';
import { LoginComponent } from './login/login.component';
import { ProjectsManagementComponent } from './projects-management/projects-management.component';
import { ResourceManagementComponent } from './resource-management/resource-management.component';
import { TaskManagementComponent } from './task-management/task-management.component';
import { RiskManagementComponent } from './risk-management/risk-management.component';
import { BudgetManagementComponent } from './budget-management/budget-management.component';
import { RouterLinkActive } from '@angular/router';
 import { MatToolbarModule } from '@angular/material/toolbar';
 import { MatTableModule } from '@angular/material/table';
 import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatInputModule} from '@angular/material/input';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatSelectModule} from '@angular/material/select';
import { CreateRiskDialogComponent } from './create-risk-dialog/create-risk-dialog.component';
import {  FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog'; // Import MatDialogModule
import { NgChartsModule } from 'ng2-charts';
 
@NgModule({
  declarations: [
    AppComponent,
    LayoutComponent,
    LoginComponent,
    ProjectsManagementComponent,
    ResourceManagementComponent,
    TaskManagementComponent,
    RiskManagementComponent,
    BudgetManagementComponent,
    CreateRiskDialogComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    RouterLinkActive,
    MatToolbarModule,
    MatTableModule,
    MatInputModule,
    MatIconModule,
    MatFormFieldModule,
    BrowserAnimationsModule,
    MatSelectModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule,
     NgChartsModule
    
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

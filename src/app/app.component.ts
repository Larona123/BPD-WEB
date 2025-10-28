import { Component } from '@angular/core';
import { ProjectService } from './services/projects.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
users: any[] = [];

  constructor(private userService: ProjectService) {}

  ngOnInit(): void {
    
     
  }
}
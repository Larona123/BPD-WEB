import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateRiskDialogComponent } from './create-risk-dialog.component';

describe('CreateRiskDialogComponent', () => {
  let component: CreateRiskDialogComponent;
  let fixture: ComponentFixture<CreateRiskDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreateRiskDialogComponent]
    });
    fixture = TestBed.createComponent(CreateRiskDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

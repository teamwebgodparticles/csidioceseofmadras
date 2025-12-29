import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiocesanLiturgyComponent } from './diocesan-liturgy.component';

describe('DiocesanLiturgyComponent', () => {
  let component: DiocesanLiturgyComponent;
  let fixture: ComponentFixture<DiocesanLiturgyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DiocesanLiturgyComponent]
    });
    fixture = TestBed.createComponent(DiocesanLiturgyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

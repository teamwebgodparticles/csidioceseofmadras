import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BishopInMadrasComponent } from './bishop-in-madras.component';

describe('BishopInMadrasComponent', () => {
  let component: BishopInMadrasComponent;
  let fixture: ComponentFixture<BishopInMadrasComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BishopInMadrasComponent]
    });
    fixture = TestBed.createComponent(BishopInMadrasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrowingInFaithComponent } from './growing-in-faith.component';

describe('GrowingInFaithComponent', () => {
  let component: GrowingInFaithComponent;
  let fixture: ComponentFixture<GrowingInFaithComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GrowingInFaithComponent]
    });
    fixture = TestBed.createComponent(GrowingInFaithComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

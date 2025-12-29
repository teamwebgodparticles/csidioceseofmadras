import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EcumenismComponent } from './ecumenism.component';

describe('EcumenismComponent', () => {
  let component: EcumenismComponent;
  let fixture: ComponentFixture<EcumenismComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EcumenismComponent]
    });
    fixture = TestBed.createComponent(EcumenismComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

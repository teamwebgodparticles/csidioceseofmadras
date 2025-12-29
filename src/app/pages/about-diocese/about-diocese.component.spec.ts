import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutDioceseComponent } from './about-diocese.component';

describe('AboutDioceseComponent', () => {
  let component: AboutDioceseComponent;
  let fixture: ComponentFixture<AboutDioceseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AboutDioceseComponent]
    });
    fixture = TestBed.createComponent(AboutDioceseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

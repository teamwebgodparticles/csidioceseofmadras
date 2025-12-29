import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImpactOurCommunityComponent } from './impact-our-community.component';

describe('ImpactOurCommunityComponent', () => {
  let component: ImpactOurCommunityComponent;
  let fixture: ComponentFixture<ImpactOurCommunityComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ImpactOurCommunityComponent]
    });
    fixture = TestBed.createComponent(ImpactOurCommunityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

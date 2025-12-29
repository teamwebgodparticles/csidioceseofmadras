import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MusicArtCultureComponent } from './music-art-culture.component';

describe('MusicArtCultureComponent', () => {
  let component: MusicArtCultureComponent;
  let fixture: ComponentFixture<MusicArtCultureComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MusicArtCultureComponent]
    });
    fixture = TestBed.createComponent(MusicArtCultureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

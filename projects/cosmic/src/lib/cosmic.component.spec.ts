import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CosmicComponent } from './cosmic.component';

describe('CosmicComponent', () => {
  let component: CosmicComponent;
  let fixture: ComponentFixture<CosmicComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CosmicComponent]
    });
    fixture = TestBed.createComponent(CosmicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

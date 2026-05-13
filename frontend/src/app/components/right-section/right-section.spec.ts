import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RightSection } from './right-section';

describe('RightSection', () => {
  let component: RightSection;
  let fixture: ComponentFixture<RightSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RightSection],
    }).compileComponents();

    fixture = TestBed.createComponent(RightSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

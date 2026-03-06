import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Busbooking } from './busbooking';

describe('Busbooking', () => {
  let component: Busbooking;
  let fixture: ComponentFixture<Busbooking>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Busbooking]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Busbooking);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

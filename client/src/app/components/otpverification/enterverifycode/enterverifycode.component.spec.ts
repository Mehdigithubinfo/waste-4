import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnterverifycodeComponent } from './enterverifycode.component';

describe('EnterverifycodeComponent', () => {
  let component: EnterverifycodeComponent;
  let fixture: ComponentFixture<EnterverifycodeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnterverifycodeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EnterverifycodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

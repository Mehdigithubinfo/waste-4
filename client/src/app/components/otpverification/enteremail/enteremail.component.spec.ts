import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnterphonenumberComponent } from './enteremail.component';

describe('EnterphonenumberComponent', () => {
  let component: EnterphonenumberComponent;
  let fixture: ComponentFixture<EnterphonenumberComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnterphonenumberComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EnterphonenumberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

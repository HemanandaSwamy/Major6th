import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AaaaaaComponent } from './aaaaaa.component';

describe('AaaaaaComponent', () => {
  let component: AaaaaaComponent;
  let fixture: ComponentFixture<AaaaaaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AaaaaaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AaaaaaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

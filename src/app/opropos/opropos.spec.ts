import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Opropos } from './opropos';

describe('Opropos', () => {
  let component: Opropos;
  let fixture: ComponentFixture<Opropos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Opropos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Opropos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

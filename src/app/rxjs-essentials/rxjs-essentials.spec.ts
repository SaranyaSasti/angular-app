import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RxjsEssentials } from './rxjs-essentials';

describe('RxjsEssentials', () => {
  let component: RxjsEssentials;
  let fixture: ComponentFixture<RxjsEssentials>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsEssentials],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsEssentials);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

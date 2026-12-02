import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalBasedComponents } from './signal-based-components';

describe('SignalBasedComponents', () => {
  let component: SignalBasedComponents;
  let fixture: ComponentFixture<SignalBasedComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalBasedComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(SignalBasedComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

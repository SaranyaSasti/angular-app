import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemRowComponent } from './item-row-component';

describe('ItemRowComponent', () => {
  let component: ItemRowComponent;
  let fixture: ComponentFixture<ItemRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemRowComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ItemRowComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

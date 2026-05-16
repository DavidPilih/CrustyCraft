import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CostumerList } from './costumer-list';

describe('CostumerList', () => {
  let component: CostumerList;
  let fixture: ComponentFixture<CostumerList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CostumerList],
    }).compileComponents();

    fixture = TestBed.createComponent(CostumerList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

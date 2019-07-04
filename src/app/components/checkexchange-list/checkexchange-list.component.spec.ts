import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckexchangeListComponent } from './checkexchange-list.component';

describe('CheckexchangeListComponent', () => {
  let component: CheckexchangeListComponent;
  let fixture: ComponentFixture<CheckexchangeListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CheckexchangeListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CheckexchangeListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckexchangeNewComponent } from './checkexchange-new.component';

describe('CheckexchangeNewComponent', () => {
  let component: CheckexchangeNewComponent;
  let fixture: ComponentFixture<CheckexchangeNewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CheckexchangeNewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CheckexchangeNewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

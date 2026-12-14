import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreerSession } from './creer-session';

describe('CreerSession', () => {
  let component: CreerSession;
  let fixture: ComponentFixture<CreerSession>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreerSession]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreerSession);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

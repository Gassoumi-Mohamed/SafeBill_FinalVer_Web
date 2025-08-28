import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsClientInterfaceComponent } from './details-client-interface';

describe('DetailsClientInterfaceComponent', () => {
  let component: DetailsClientInterfaceComponent;
  let fixture: ComponentFixture<DetailsClientInterfaceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsClientInterfaceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailsClientInterfaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

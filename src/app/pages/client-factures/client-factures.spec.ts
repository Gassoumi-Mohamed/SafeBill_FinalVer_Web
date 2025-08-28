import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientFactures } from './client-factures';

describe('ClientFactures', () => {
  let component: ClientFactures;
  let fixture: ComponentFixture<ClientFactures>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientFactures]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientFactures);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

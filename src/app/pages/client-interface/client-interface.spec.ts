import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientInterface } from './client-interface';

describe('ClientInterface', () => {
  let component: ClientInterface;
  let fixture: ComponentFixture<ClientInterface>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientInterface]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientInterface);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

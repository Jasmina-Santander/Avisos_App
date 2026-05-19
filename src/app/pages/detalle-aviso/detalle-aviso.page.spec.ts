import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetalleAvisoPage } from './detalle-aviso.page';

describe('DetalleAvisoPage', () => {
  let component: DetalleAvisoPage;
  let fixture: ComponentFixture<DetalleAvisoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalleAvisoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

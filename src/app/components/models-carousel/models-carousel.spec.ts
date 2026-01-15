import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModelsCarouselComponent } from './models-carousel.component';

describe('ModelsCarouselComponent', () => {
  let component: ModelsCarouselComponent;
  let fixture: ComponentFixture<ModelsCarouselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModelsCarouselComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ModelsCarouselComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

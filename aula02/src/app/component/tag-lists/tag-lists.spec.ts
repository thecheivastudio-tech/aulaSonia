import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TagLists } from './tag-lists';

describe('TagLists', () => {
  let component: TagLists;
  let fixture: ComponentFixture<TagLists>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TagLists],
    }).compileComponents();

    fixture = TestBed.createComponent(TagLists);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectComponent, SelectOption } from './select';
import { UiLib } from './ui-lib';

describe('UiLib', () => {
  let component: UiLib;
  let fixture: ComponentFixture<UiLib>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiLib],
    }).compileComponents();

    fixture = TestBed.createComponent(UiLib);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('SelectComponent', () => {
  let fixture: ComponentFixture<SelectComponent>;
  const aliveOption: SelectOption = { label: 'Alive', value: 'Alive' };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SelectComponent] }).compileComponents();
    fixture = TestBed.createComponent(SelectComponent);
    fixture.componentRef.setInput('options', [aliveOption]);
    fixture.componentRef.setInput('label', 'Status');
    fixture.componentRef.setInput('controlId', 'status');
    fixture.componentRef.setInput('value', aliveOption.value);
    fixture.detectChanges();
  });

  it('associates the visible label with the select', () => {
    const label = fixture.nativeElement.querySelector('label') as HTMLLabelElement;
    const select = fixture.nativeElement.querySelector('select') as HTMLSelectElement;

    expect(label.htmlFor).toBe('status');
    expect(select.id).toBe('status');
  });

  it('clears its model when the placeholder is selected', () => {
    const select = fixture.nativeElement.querySelector('select') as HTMLSelectElement;
    select.value = '';
    select.dispatchEvent(new Event('change'));

    expect(fixture.componentInstance.value()).toBeNull();
  });

  it('emits the selected option object', () => {
    const emitted: SelectOption[] = [];
    fixture.componentInstance.selectionChange.subscribe((option) => emitted.push(option));
    const select = fixture.nativeElement.querySelector('select') as HTMLSelectElement;
    select.value = aliveOption.value;
    select.dispatchEvent(new Event('change'));

    expect(emitted).toEqual([aliveOption]);
  });
});


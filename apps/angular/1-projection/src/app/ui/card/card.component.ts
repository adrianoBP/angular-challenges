import { NgOptimizedImage } from '@angular/common';
import {
  Component,
  contentChild,
  input,
  output,
  TemplateRef,
} from '@angular/core';
import { HasId, ListItemComponent } from '../list-item/list-item.component';

@Component({
  selector: 'app-card',
  template: `
    <div
      [style.background-color]="backgroundColor()"
      class="flex w-fit flex-col gap-3 rounded-md border-2 border-black p-4">
      <img [ngSrc]="'assets/img/' + image()" width="200" height="200" alt="" />

      <section>
        @for (item of list(); track item) {
          <app-list-item
            [item]="item"
            (onDelete)="deleteItem($event)"
            [customItemTemplate]="customItemTemplate()"></app-list-item>
        }
      </section>

      <button
        class="rounded-sm border border-blue-500 bg-blue-300 p-2"
        (click)="addNewItem()">
        Add
      </button>
    </div>
  `,
  imports: [ListItemComponent, NgOptimizedImage],
})
export class CardComponent {
  readonly list = input<any[] | null>(null);
  readonly backgroundColor = input('');
  readonly image = input('');

  readonly customItemTemplate = contentChild.required(TemplateRef<HasId>);

  onAdd = output();
  onDelete = output<number>();

  addNewItem() {
    this.onAdd.emit();
  }

  deleteItem(id: number) {
    this.onDelete.emit(id);
  }
}

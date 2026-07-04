import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  TemplateRef,
} from '@angular/core';

export interface HasId {
  id: number;
}

@Component({
  selector: 'app-list-item',
  imports: [NgTemplateOutlet],
  template: `
    <div class="flex justify-between border border-gray-300 px-2 py-1">
      <ng-template
        [ngTemplateOutlet]="customItemTemplate()"
        [ngTemplateOutletContext]="{ $implicit: item() }"></ng-template>
      <button (click)="delete(item().id)">
        <img class="h-5" src="assets/svg/trash.svg" alt="trash" />
      </button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListItemComponent {
  readonly item = input.required<HasId>();
  readonly customItemTemplate = input.required<TemplateRef<any>>();

  onDelete = output<number>();

  delete(id: number) {
    this.onDelete.emit(id);
  }
}

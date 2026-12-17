import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ISortingStrategy, SortingDirection } from '@infragistics/igniteui-angular/core';
import { IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { DATA } from './data';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent],
})
export class Home {
  protected readonly data = signal(DATA);

  // ReorderLevel 列 (2 列目) の sortStrategy にバインドする、独自のソートルール。
  protected readonly customSortStrategy: ISortingStrategy = new CustomSortStrategy();
}

// 偶数を先に並べ、昇順と降順を入れ替えるソートルール。
export class CustomSortStrategy implements ISortingStrategy {
  sort(data: any[], fieldName: string, dir: SortingDirection): any[] {
    const key = fieldName;
    const reverse = dir === SortingDirection.Desc ? 1 : -1;
    const cmpFunc = (obj1: any, obj2: any) => {
      return this.compareObjects(obj1, obj2, key, reverse);
    };
    return data.sort(cmpFunc);
  }

  compareObjects(obj1: any, obj2: any, key: string, reverse: number): number {
    const a = obj1[key];
    const b = obj2[key];
    return reverse * this.sortByParity(a, b);
  }

  sortByParity(a: any, b: any): number {
    return a % 2 === 0 ? -1 : b % 2 === 0 ? 1 : 0;
  }
}

import { Component, OnInit, ViewChild } from '@angular/core';
import { IgxGridComponent, ISortingStrategy, SortingDirection } from 'igniteui-angular';
import { DATA } from './data';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'igx-grid-custom-sort';
  @ViewChild('grid1') grid1: IgxGridComponent;
  public data: any[];
  public customSortStrategy: ISortingStrategy;

  ngOnInit(): void {
    this.data = DATA;
    // customSortStrategy は、2列目の sortStrategy インプットにバインドするオブジェクト
    this.customSortStrategy = new CustomSortStrategy();
  }
}

export class CustomSortStrategy implements ISortingStrategy {
  sort(data: any[], fieldName: string, dir: SortingDirection): Array<any> {
    const key = fieldName;
    const reverse = (dir === SortingDirection.Desc ? 1 : -1);
    const cmpFunc = (obj1, obj2) => {
      return this.compareObjects(obj1, obj2, key, reverse);
    };
    return data.sort(cmpFunc);
  }
  compareObjects(obj1: object, obj2: object, key: string, reverse: number): number {
    const a = obj1[key];
    const b = obj2[key];
    return reverse * this.sortByParity(a, b);
  }
  sortByParity(a: any, b: any): number {
    return a % 2 === 0 ? -1 : b % 2 === 0 ? 1 : 0;
  }
}

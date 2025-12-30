import { Component, OnInit, ViewChild, AfterViewInit, TemplateRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AppConfigService } from 'src/app/core/services/app-config.service';

@Component({
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit, AfterViewInit {

  displayedColumns: string[] = ['id', 'title', 'description', 'category', 'price', 'image'];
  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild('detailTpl') detailTpl!: TemplateRef<any>;

  selectedProduct: any = null;

  constructor(private http: HttpClient, private dialog: MatDialog, private snack: MatSnackBar, private cfg: AppConfigService) { }

  ngOnInit() {
    const url = this.cfg.getApiUrl('products');
    this.http.get<any>(url)
      .subscribe({
        next: (res) => this.dataSource.data = res.products || [],
        error: (err) => {
          console.error(err);
          this.snack.open(err?.message || 'Failed to load products', 'Close', { duration: 5000 });
        }
      });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

}

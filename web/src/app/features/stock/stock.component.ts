import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

type Row = {
  product_id:number; product_code:string; product_desc:string;
  branch_id:number;  branch_code:string;  branch_desc:string;
  quantity:number;
};

@Component({
  selector: 'app-stock',
  standalone: true,
  imports: [CommonModule, FormsModule, MatTableModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
  <div class="card">
    <h3 style="margin:0 0 12px 0">Stock</h3>
    <table mat-table [dataSource]="data" class="mat-elevation-z1">
      <ng-container matColumnDef="product"><th mat-header-cell *matHeaderCellDef>Producto</th>
        <td mat-cell *matCellDef="let r">{{r.product_code}} — {{r.product_desc}}</td></ng-container>
      <ng-container matColumnDef="branch"><th mat-header-cell *matHeaderCellDef>Sucursal</th>
        <td mat-cell *matCellDef="let r">{{r.branch_code}} — {{r.branch_desc}}</td></ng-container>
      <ng-container matColumnDef="quantity"><th mat-header-cell *matHeaderCellDef>Cantidad</th>
        <td mat-cell *matCellDef="let r">{{r.quantity}}</td></ng-container>
      <ng-container matColumnDef="actions"><th mat-header-cell *matHeaderCellDef></th>
        <td mat-cell *matCellDef="let r">
          <button mat-button (click)="edit(r)">Editar</button>
          <button mat-button color="warn" (click)="remove(r)">Eliminar</button>
        </td></ng-container>
      <tr mat-header-row *matHeaderRowDef="cols"></tr>
      <tr mat-row *matRowDef="let row; columns: cols;"></tr>
    </table>
  </div>

  <div class="card form-card" style="display:grid;grid-template-columns:repeat(3,1fr) auto;gap:12px;">
    <mat-form-field appearance="outline"><mat-label>ID Producto</mat-label><input matInput type="number" [(ngModel)]="form.product_id"></mat-form-field>
    <mat-form-field appearance="outline"><mat-label>ID Sucursal</mat-label><input matInput type="number" [(ngModel)]="form.branch_id"></mat-form-field>
    <mat-form-field appearance="outline"><mat-label>Cantidad</mat-label><input matInput type="number" [(ngModel)]="form.quantity"></mat-form-field>
    <div style="display:flex;gap:8px;align-items:center;">
      <button mat-raised-button color="primary" (click)="save()">{{editing?'Actualizar':'Guardar'}}</button>
      <button mat-stroked-button (click)="reset()">Limpiar</button>
    </div>
  </div>
  `
})
export class StockComponent implements OnInit {
  api = 'http://localhost:3000/stock';
  data: Row[] = [];
  cols = ['product','branch','quantity','actions'];
  form: any = { product_id: null, branch_id: null, quantity: 0 };
  editing = false;

  constructor(private http: HttpClient) {}
  ngOnInit(){ this.load(); }
  load(){ this.http.get<Row[]>(this.api).subscribe(r => this.data = r); }
  save(){
    if(!this.form.product_id || !this.form.branch_id) return alert('Completa IDs de producto y sucursal');
    this.http.put(this.api, this.form).subscribe(_=>{ this.reset(); this.load(); });
  }
  edit(r: Row){ this.form = { product_id: r.product_id, branch_id: r.branch_id, quantity: r.quantity }; this.editing = true; }
  remove(r: Row){
    if(confirm('¿Eliminar registro de stock?')){
      this.http.request('delete', this.api, { body: { product_id: r.product_id, branch_id: r.branch_id }}).subscribe(_=> this.load());
    }
  }
  reset(){ this.form = { product_id: null, branch_id: null, quantity: 0 }; this.editing = false; }
}

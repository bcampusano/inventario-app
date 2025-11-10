import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

type Product = { id:number; code:string; description:string; price:number };

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, MatTableModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
  <div class="card">
    <h3 style="margin:0 0 12px 0">Productos</h3>
    <table mat-table [dataSource]="data" class="mat-elevation-z1">
      <ng-container matColumnDef="id"><th mat-header-cell *matHeaderCellDef>#</th><td mat-cell *matCellDef="let r">{{r.id}}</td></ng-container>
      <ng-container matColumnDef="code"><th mat-header-cell *matHeaderCellDef>Código</th><td mat-cell *matCellDef="let r">{{r.code}}</td></ng-container>
      <ng-container matColumnDef="description"><th mat-header-cell *matHeaderCellDef>Descripción</th><td mat-cell *matCellDef="let r">{{r.description}}</td></ng-container>
      <ng-container matColumnDef="price"><th mat-header-cell *matHeaderCellDef>Precio</th><td mat-cell *matCellDef="let r">{{r.price}}</td></ng-container>
      <ng-container matColumnDef="actions"><th mat-header-cell *matHeaderCellDef></th><td mat-cell *matCellDef="let r">
        <button mat-button (click)="edit(r)">Editar</button>
        <button mat-button color="warn" (click)="remove(r)">Eliminar</button>
      </td></ng-container>
      <tr mat-header-row *matHeaderRowDef="cols"></tr>
      <tr mat-row *matRowDef="let row; columns: cols;"></tr>
    </table>
  </div>

  <div class="card form-card" style="display:grid;grid-template-columns:1fr 2fr 1fr auto;gap:12px;">
    <mat-form-field appearance="outline"><mat-label>Código</mat-label><input matInput [(ngModel)]="form.code"></mat-form-field>
    <mat-form-field appearance="outline"><mat-label>Descripción</mat-label><input matInput [(ngModel)]="form.description"></mat-form-field>
    <mat-form-field appearance="outline"><mat-label>Precio</mat-label><input matInput type="number" [(ngModel)]="form.price"></mat-form-field>
    <div style="display:flex;gap:8px;align-items:center;">
      <button mat-raised-button color="primary" (click)="save()">{{form.id?'Actualizar':'Crear'}}</button>
      <button mat-stroked-button (click)="reset()">Limpiar</button>
    </div>
  </div>
  `
})
export class ProductsComponent implements OnInit {
  api = 'http://localhost:3000/products';
  data: Product[] = [];
  cols = ['id','code','description','price','actions'];
  form: Partial<Product> = {};
  constructor(private http: HttpClient) {}
  ngOnInit(){ this.load(); }
  load(){ this.http.get<Product[]>(this.api).subscribe(r => this.data = r); }
  save(){
    if(!this.form.code || !this.form.description || this.form.price == null) return alert('Completa todos los campos');
    if(this.form.id){
      this.http.put<Product>(`${this.api}/${this.form.id}`, this.form).subscribe(_=>{ this.reset(); this.load(); });
    }else{
      this.http.post<Product>(this.api, this.form).subscribe(_=>{ this.reset(); this.load(); });
    }
  }
  edit(r: Product){ this.form = { ...r }; }
  remove(r: Product){ if(confirm('¿Eliminar producto?')) this.http.delete(`${this.api}/${r.id}`).subscribe(_=> this.load()); }
  reset(){ this.form = {}; }
}

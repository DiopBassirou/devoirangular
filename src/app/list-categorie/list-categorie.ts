import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-list-categorie',
  imports: [],
  templateUrl: './list-categorie.html',
  styleUrl: './list-categorie.css',
})
export class ListCategorie {
articles: {
    
    id_categorie: number,
    libelle: string
   } []= [];
 constructor(public http: HttpClient) {

  this.http.get('http://localhost/taf/categorie/get').subscribe((data: any) => {
    console.log(data);
    if(!data.status) return;
    this.articles = data.data;
  });
 }
}

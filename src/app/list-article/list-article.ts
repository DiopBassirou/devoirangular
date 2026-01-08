import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-list-article',
  imports: [],
  templateUrl: './list-article.html',
  styleUrl: './list-article.css',
})
export class ListArticle {
  articles: {
    created_at: string,
    description: string,
    id_article: number,
    id_categorie: number,
    titre: string
   } []= [];
  new_articles= {
    created_at: '10-02-2000',
    description: 'plus 6',
    id_categorie: 2,
    titre: 'test toure'
  };

 constructor(public http: HttpClient) {

 }
 getArticles() {
  this.http.get('http://localhost/taf/article/get').subscribe((data: any) => {
    console.log(data);
    if(!data.status) return;
    this.articles = data.data;
  });
 }
 postArticles() {
  this.http.post('http://localhost/taf/article/add',this.new_articles).subscribe((data: any) => {
    console.log(data);
    if(!data.status) return;
    this.articles = data.data;
  });
 }
}

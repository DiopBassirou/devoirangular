import { Routes } from '@angular/router';
import { Pipe } from './pipe/pipe';
import { Login } from './login/login';
import { Header } from './header/header';
import { ListArticle } from './list-article/list-article';
import { ListCategorie } from './list-categorie/list-categorie';

export const routes: Routes = [
    {
        path: "",
        component:ListArticle
    },
    {
        path: "pip",
        component:Header
    },
    {
        path: "pip/:id",
        component:Header
    }
    
];

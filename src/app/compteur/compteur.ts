import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-compteur',
  imports: [FormsModule],
  templateUrl: './compteur.html',
  styleUrl: './compteur.css',
})
export class Compteur implements OnInit {
indice:number=0;
input :number=10;
  ngOnInit(): void {
    this.indice
    throw new Error('Method not implemented.');
  }
  prenom :string='Bassirou'
  
  plus(){
    this.indice++
  }
  moins(){
    this.indice--
  }
  zero(){
    this.indice=0
  }
}

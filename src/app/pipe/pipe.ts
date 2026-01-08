import { CommonModule } from '@angular/common';
import { Component, input, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pipe',
  imports: [CommonModule,FormsModule],
  templateUrl: './pipe.html',
  styleUrl: './pipe.css',
})
export class Pipe {
//   notes:number[]=[10,15,20,12,18]
//   is_loading:boolean=false
//  texte: string ="Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt quo enim ullam esse dolorem debitis! Eaque vel aut assumenda iusto veniam minus voluptas! Perspiciatis repellat recusandae, laboriosam sed molestiae ut? rfggkmgmmmbmmbmvcvhkkkkkkcnvbnn cvbkooq2owieu5uurhgidzaqetvnbhofotujeenm,osdofgiivnnveeh"
//  afficherplus(){
//   this.is_loading=!this.is_loading;
// }

@Input () input :number=0;
form={
  email:"",
  password:""
}


}

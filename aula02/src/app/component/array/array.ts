import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-array',
  styleUrl: './array.css',
  templateUrl: './array.html',
})
export class Array {
  numero: number = 40;
  /*queremos o predio numeros*/
  numeros: number [] = [1,2,3,4,5,6,7,1000];


constructor() {
  console.log(this.numeros[0]);
  console.log(this.numeros[9]);
  //console.log(this.numeros[10]); nao tem no array
  /**criamos uma variavel LOCAL "i" */
  
  
  
}

}

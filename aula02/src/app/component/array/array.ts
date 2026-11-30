import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-array',
  styleUrl: './array.css',
  templateUrl: './array.html',
})
export class Array {
  /*var de number*/
  numero: number = 40;
  /*queremos o predio numeros*/
  numeros: number [] = [1,2,3,4,5,6,7,1000];
  
/*var de string*/
  localstring: string = "Mariza";
  /*queremos o predio strings*/
  localstrings: string[] = ["Ana", "Beatriz", "Carlos", "Daniela", "Eduardo", "Fernanda", "Gabriel", "Helena"];

constructor() {
  console.log(this.numeros[0]);
  console.log(this.numeros[1]);
  //console.log(this.numeros[10]); nao tem no array
  /**criamos uma variavel LOCAL "i" e fazemos a comparação dela com outro numero e depois o incremento */
  for (let i = 0; i < this.numeros.length; i++) {
    const element = this.numeros[i];
    console.log("meu Indice, ou meu Andar: ", i , "meu prédio de numeros: ", element);

  }
  
  console.log("*************");
  console.log(this.localstrings[7]);

    for (let i = 0; i < this.localstrings.length; i++) {
      const aluno = this.localstrings[i];
      console.log("meu Indice, ou meu Andar: ", i , "meu prédio de numeros: ", aluno);

    }
  
} //fim do construtor
} //fim da classe

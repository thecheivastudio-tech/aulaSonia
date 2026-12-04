import { Component } from '@angular/core';

/**** criando nosso type, tem a mesma funçao da interfa */
type Aluno = {
  id: number;
  nome: string;
  endereco: string;
  curso: string;
  aprovacao: boolean;
  UCs: string[];
};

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
  numeros: number[] = [1, 2, 3, 4, 5, 6, 7, 1000, 2000];

  /*var de string*/
  localstring: string = 'Mariza';
  /*queremos o predio strings*/
  localstrings: string[] = [
    'Ana',
    'Beatriz',
    'Carlos',
    'Daniela',
    'Eduardo',
    'Fernanda',
    'Gabriel',
    'Helena',
  ];
  

  /*variavel do tipo objeto, usamos a palavra NEW*/
lucas: Aluno = {id: 1000, nome: 'Lucas', endereco: 'Rua A, 123', curso: 'nivel 4', aprovacao: true, UCs: ['00678', '00345', '00987']

};
luciana: Aluno = {id: 1001, nome: 'Luciana', endereco: 'Rua B, 456', curso: 'nivel 3', aprovacao: false, UCs: ['00678', '00345', '00987']

};

alunos: Aluno[] = [this.lucas, this.luciana];


  constructor() {
    console.log(this.numeros[0]);
    console.log(this.numeros[1]);
    //console.log(this.numeros[10]); nao tem no array
    /**criamos uma variavel LOCAL "i" e fazemos a comparação dela com outro numero e depois o incremento */
    for (let i = 0; i < this.numeros.length; i++) {
      const element = this.numeros[i];
      console.log('meu Indice, ou meu Andar: ', i, 'meu prédio de numeros: ', element);
    }

    console.log('*************');
    console.log(this.localstrings[7]);

    for (let i = 0; i < this.localstrings.length; i++) {
      const aluno = this.localstrings[i];
      console.log('meu Indice, ou meu Andar: ', i, 'meu prédio de numeros: ', aluno);
    }
  } //fim do construtor
} //fim da classe

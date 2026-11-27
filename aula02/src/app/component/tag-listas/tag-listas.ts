import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-tag-listas',
  styleUrl: './tag-listas.css',
  templateUrl: './tag-listas.html',
})
export class TagListas {
  //**variáveis globais  */
  //string é padrão que fica entre aspas ou pelica, simples ou duplas, e é usado para representar texto. Por exemplo, "Olá, mundo!" é uma string que contém a mensagem de saudação. As strings podem ser manipuladas e combinadas usando operadores e métodos específicos em linguagens de programação.
  //string é um tipo de dado que representa uma sequência de caracteres. Ele é usado para armazenar texto, como nomes, mensagens, endereços, etc. Em TypeScript, você pode declarar uma variável do tipo string usando a palavra-chave "string". Por exemplo:

  nome_variavel: string = 'Olá, mundo!';
  nome_variavel1: string = 'Olá, mundo!';
  /**number */
  nome_variavel_number: number = 42; // Exemplo de variável do tipo number
  /**boolean */
  nome_variavel_boolean: boolean = true; // Exemplo de variável do tipo boolean
  nome_variavel_boolean2: boolean = false;

  /**este é o construtor */
  constructor();

  //o metodo console.log() é usado para exibir mensagens no console do navegador ou no terminal durante a execução de um programa. Ele é comumente utilizado para depuração e registro de informações. Por exemplo, você pode usar console.log("Mensagem") para imprimir uma mensagem no console.
  constructor() {
    console.log('Olá, mundo!');
    console.log('O valor da variável nome_variavel é:', this.nome_variavel);
    console.log('O valor da variável nome_variavel1 é:', this.nome_variavel1);
    console.log('O valor da variável nome_variavel_number é:', this.nome_variavel_number);
    console.log('O valor da variável nome_variavel_boolean é:', this.nome_variavel_boolean);
    console.log('O valor da variável nome_variavel_boolean2 é:', this.nome_variavel_boolean2);

    this.nome_variavel = 'olarilolá !'; // Inicializando a variável no construtor
 /*Criando error de tipagens */
 //this.nomeVariavelNumber = "Roberta";
 //this.nomeVariavelBooleanTrue = 10;
 
 /****chamado o metodo no constructor*/
    this.metodoImprimir();

  } //fim do constructor          

metodoImprimir() {
    console.log('Método imprimir: ' , this.nome_variavel_boolean);
  } //fim doconstructor
} //fim de classe

import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-avatar',
  styleUrl: './avatar.css',
  templateUrl: './avatar.html',
})
export class Avatar {

  nome: string = 'Iva';

  signOut() {
    console.log('Deslogado....');
  }
}

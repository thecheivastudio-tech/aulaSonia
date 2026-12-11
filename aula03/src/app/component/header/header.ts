import { Component } from '@angular/core';
import { Avatar } from '../avatar/avatar';

@Component({
  imports: [Avatar],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {}

import { Component } from '@angular/core';
import {Navbar} from './navbar/navbar';
import {Sidebar} from './sidebar/sidebar';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [Navbar,Sidebar,RouterOutlet],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
     
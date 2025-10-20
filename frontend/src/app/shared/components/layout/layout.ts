import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, HeaderComponent, Footer],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {}

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { faBrandSellcast } from '@ng-icons/font-awesome/brands';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, NgIcon],
  viewProviders: [provideIcons({ faBrandSellcast })],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {}

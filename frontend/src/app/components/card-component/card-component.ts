import { Component } from '@angular/core';

@Component({
  selector: 'app-card-component',
  imports: [],
  templateUrl: './card-component.html',
  styleUrl: './card-component.css'
})
export class CardComponent {

  imageUrl = 'https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp';
  altText = 'Shoes';
  title = 'Shoes!';
  description = 'If a dog chews shoes whose shoes does he choose?';
  price = '$120.00';

  handleBuy() {
    alert('Buy clicked!');
  }
}

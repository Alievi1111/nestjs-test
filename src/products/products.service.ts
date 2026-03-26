import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
  products = [
    {
      id: 1,
      name: 'apple',
    },
    {
      id: 2,
      name: 'banana',
    },
  ];
  getProducts() {
    return this.products;
  }
}

import { Injectable } from '@angular/core';
import { Ingredients } from '../shared/ingredients.model';

@Injectable({
  providedIn: 'root',
})
export class ShoppingListService {
  // her Ingredients : is like the format of the dat that will follow inside the ingredients variable
  ingredients: Ingredients[] = [
    // here is the data that will handel it
    new Ingredients('Apple', 100),
    new Ingredients('Pizza', 15),
    new Ingredients('Mango', 60),
  ];

  constructor() {}

  getIngredients() {
    return this.ingredients;
  }

  addIngredient(ingredient: Ingredients) {
    this.ingredients.push(ingredient);
  }

  addIngredients(ingredients: Ingredients[]) {
    this.ingredients.push(...ingredients);
  }

}

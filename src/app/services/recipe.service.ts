import { EventEmitter, Injectable } from '@angular/core';
import { Recipe } from '../recipes/recipe.modle';
import { Ingredients } from '../shared/ingredients.model';
import { ShoppingListService } from './shopping-list.service';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  // from here it will be the data will stored and we will get it when it's time 
 recipes: Recipe[] = [
  new Recipe('test recipe 1', 'This is test 1 description for recipe', '/assets/images/recepe.jpg',[
    new Ingredients("ing1",10),
    new Ingredients("ing2",20)
  ]),
  new Recipe('test recipe 2', 'This is test 2 description for recipe', '/assets/images/recepe.jpg',[
    new Ingredients("ing3",100),
    new Ingredients("ing4",200)
  ]),
  new Recipe('test recipe 3', 'This is test 3 descripti on for recipe', '/assets/images/recepe.jpg',[
    new Ingredients("ing5",20),
    new Ingredients("ing6",40)
  ]),
  new Recipe('test recipe 4', 'This is test 4 description for recipe', '/assets/images/recepe.jpg',[
    new Ingredients("ing7",500),
    new Ingredients("ing8",2000)
  ])
 ];

  recipeSelected = new Subject<Recipe>();  // in here it will hold the variable recipe from recipe-item.component.ts

  constructor(private shoppingListService: ShoppingListService) { }

  // here to use it in the component 
  getRecipes() {
    return this.recipes;
  }
  addIngredientsToShoppingList(ingredients: Ingredients[]) {
    this.shoppingListService.addIngredients(ingredients);
  } 

  getRecipeById(id:number)
  {
    return this.recipes[id];
  }
}

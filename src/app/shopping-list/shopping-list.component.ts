import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { Ingredients } from '../shared/ingredients.model';
import { ShoppingListService } from '../services/shopping-list.service';

@Component({
  selector: 'app-shopping-list',
  templateUrl: './shopping-list.component.html',
  styleUrls: ['./shopping-list.component.css']
})
export class ShoppingListComponent implements OnInit {
 

  ingredients : Ingredients[] = []

  constructor (private shoppingListService : ShoppingListService){

  }

   ngOnInit(): void {
    this.ingredients = this.shoppingListService.getIngredients();
  }




   

}
 
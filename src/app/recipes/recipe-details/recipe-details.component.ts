import { Component, Input, OnInit } from '@angular/core';
import { Recipe } from '../recipe.modle';
import { RecipeService } from 'src/app/services/recipe.service';
import { ActivatedRoute, Params, Router } from '@angular/router';

@Component({
  selector: 'app-recipe-details',
  templateUrl: './recipe-details.component.html',
  styleUrls: ['./recipe-details.component.css']
})
export class RecipeDetailsComponent implements OnInit{
  recipe?:Recipe;
  id?:number;

  constructor( 
    private recipeService : RecipeService, 
    private activatedRoute:ActivatedRoute,
    private router:Router
  ){

  }
  ngOnInit(): void {   // this part need explination and more study 
    this.activatedRoute.params.subscribe((params:Params)=>{
      this.id= +params['id']
      this.recipe = this.recipeService.getRecipeById(this.id);
    })   
  }

  addToShoppingList(){
    if(!this.recipe?.ingredients) return;
    this.recipeService.addIngredientsToShoppingList(this.recipe?.ingredients);
  }

  onEditRecipe(){
    this.router.navigate(['edit'],{relativeTo:this.activatedRoute})
  }




}

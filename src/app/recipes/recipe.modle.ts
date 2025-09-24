// from here we will orgnize any kind of varaible if he will receved any kind of data to detrmind the numbers of the variables 
// and the type of this varaibles

import { Ingredients } from "../shared/ingredients.model";

// here it's the same of the Interface 
export class Recipe {
    // here this is name is property of the recipe component or content 
    public name?: string; 
    public description?: string;
    public imagePath?: string;
    public ingredients ?: Ingredients[];

    constructor(name?: string, description?: string, imagePath?: string, ingredients?: Ingredients[]) {  // here name is parameter 
        this.name = name;  // in this step you say to the angular make the property this.name equal to the parmeter of the name that receved from the user 
        this.description = description;
        this.imagePath = imagePath;
        this.ingredients = ingredients;
    }

} 
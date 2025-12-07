var meals =[
    {
        name:"Chicken Stir-Fry",
        imgSrc:"./imgs/photo-1.jpeg",
        type:"Asian",
        level:"Easy",
        rate:4.5,
        reviews:"(324 reviews)",
        desc:"Quick and healthy stir-fry with colorful vegetables",
        prepTime:"15 min",
        cookTime:"15 min",
        serving:"4 people",
        ingredients:[
            "500g chicken breast, sliced",
            "2 bell peppers, sliced",
            "1 broccoli head, florets",
            "2 carrots, julienned",
            "3 tablespoons soy sauce",
            "2 tablespoons oyster sauce",
            "1 tablespoon sesame oil",
            "2 cloves garlic, minced",
            "Fresh ginger, grated",
        ],
        instructions:[
            "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
            "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
            "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
            "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
            "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
            "Serve immediately over steamed rice or noodles.",
        ],
        nutrition:{
            calories:"320 Kcal",
            carbohydrates:"18g",
            fiber:"5g",
            protein:"34g",
            fat:"12g",
            sodium:"840mg",
        },
        chef:[
            "Cut all ingredients before starting to cook",
            "Keep heat high for authentic stir-fry texture",
            "Don't overcrowd the wok or vegetables will steam",
            "Add cashews or peanuts for extra crunch",
        ],
        extendedTime:false,

    },
    {
        name:"Classic Beef Burger",
        imgSrc:"./imgs/photo-2.jpeg",
        type:"American",
        level:"Easy",
        rate:4.6,
        reviews:"(421 reviews)",
        desc:"Juicy homemade burger with all the fixings",
        prepTime:"15 min",
        cookTime:"20 min",
        serving:"4 people",
        ingredients:[
            "500g ground beef (80/20)",
            "4 burger buns",
            "4 slices cheddar cheese",
            "Lettuce leaves",
            "Tomato slices",
            "Red onion, sliced",
            "Pickles",
            "Burger sauce or condiments",
        ],
        instructions:[
            "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
            "Season patties generously with salt and pepper on both sides.",
            "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
            "Add cheese slices in the last minute of cooking and cover to melt.",
            "Toast burger buns lightly on the grill or in a pan.",
            "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.",
        ],
        nutrition:{
            calories:"650 Kcal",
            carbohydrates:"42g",
            fiber:"2g",
            protein:"38g",
            fat:"35g",
            sodium:"920mg",
        },
        chef:[
            "Don't press down on burgers while cooking - keeps them juicy",
            "Make indent in center to prevent burger from puffing up",
            "Let patties rest for 2-3 minutes before serving",
            "Toast buns for better texture and flavor",
        ],
        extendedTime:false,

    },
    {
        name:"BBQ Pulled Pork",
        imgSrc:"./imgs/photo-3.jpeg",
        type:"American",
        level:"Easy",
        rate:4.7,
        reviews:"(412 reviews)",
        desc:"Slow-cooked tender pork in smoky barbecue sauce",
        prepTime:"15 min",
        cookTime:"240 min",
        serving:"4 people",
        ingredients:[
            "1kg pork shoulder",
            "1 cup BBQ sauce",
            "1/2 cup apple cider vinegar",
            "2 tablespoons brown sugar",
            "1 tablespoon paprika",
            "1 tablespoon garlic powder",
            "Burger buns",
            "Coleslaw for serving",
        ],
        instructions:[
            "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
            "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
            "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
            "Remove pork and shred with two forks. Discard excess fat.",
            "Return shredded pork to slow cooker, mix with BBQ sauce.",
            "Serve on toasted buns with coleslaw on top.",
        ],
        nutrition:{
            calories:"620 Kcal",
            carbohydrates:"52g",
            fiber:"3g",
            protein:"48g",
            fat:"22g",
            sodium:"1180mg",
        },
        chef:[
            "Use pork shoulder for best results - it stays moist",
            "Let pork rest before shredding for juicier meat",
            "Make your own BBQ sauce for better flavor",
            "Leftovers freeze well for up to 3 months",
        ],
        extendedTime:true,

    },
    {
        name:"Chicken Tikka Masala",
        imgSrc:"./imgs/photo-4.jpeg",
        type:"Asian",
        level:"Intermediate",
        rate:4.7,
        reviews:"(389 reviews)",
        desc:"Rich and creamy Indian curry with tender chicken pieces",
        prepTime:"20 min",
        cookTime:"30 min",
        serving:"4 people",
        ingredients:[
            "600g chicken breast, cubed",
            "1 cup plain yogurt",
            "2 tablespoons tikka masala paste",
            "400ml coconut cream",
            "1 onion, diced",
            "4 cloves garlic, minced",
            "2 tablespoons ginger, grated",
            "400g canned tomatoes",
            "Fresh cilantro for garnish",
        ],
        instructions:[
            "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
            "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside. Cook chicken until golden, remove and set aside.",
            "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
            "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
            "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
            "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
        ],
        nutrition:{
            calories:"450 Kcal",
            carbohydrates:"24g",
            fiber:"4g",
            protein:"38g",
            fat:"22g",
            sodium:"760mg",
        },
        chef:[
            "Marinate chicken overnight for deeper flavor",
            "Use full-fat coconut cream for richest sauce",
            "Adjust spice level by varying the tikka paste amount",
            "Serve with naan bread and basmati rice",
        ],
        extendedTime:true,

    },
    {
        name:"Vegetable Curry",
        imgSrc:"./imgs/photo-5.jpeg",
        type:"Asian",
        level:"Easy",
        rate:4.6,
        reviews:"(289 reviews)",
        desc:"Hearty vegetarian curry with coconut milk",
        prepTime:"20 min",
        cookTime:"30 min",
        serving:"4 people",
        ingredients:[
            "2 potatoes, cubed",
            "1 cauliflower, florets",
            "2 carrots, sliced",
            "1 can chickpeas",
            "400ml coconut milk",
            "3 tablespoons curry powder",
            "1 onion, diced",
            "3 cloves garlic, minced",
            "Fresh spinach",
        ],
        instructions:[
            "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
            "Add potatoes and carrots, cook for 5 minutes.",
            "Pour in coconut milk and 1 cup water. Bring to simmer.",
            "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
            "Stir in fresh spinach and cook until wilted.",
            "Serve hot over basmati rice or with naan bread.",
        ],
        nutrition:{
            calories:"380 Kcal",
            carbohydrates:"48g",
            fiber:"12g",
            protein:"14g",
            fat:"16g",
            sodium:"480mg",
        },
        chef:[
            "Add vegetables in order of cooking time needed",
            "Adjust curry powder amount to taste",
            "Use full-fat coconut milk for creamier curry",
            "Add protein like tofu or paneer if desired",
        ],
        extendedTime:true,

    },
    {
        name:"Shrimp Scampi",
        imgSrc:"./imgs/photo-6.jpeg",
        type:"Seafood",
        level:"Easy",
        rate:4.8,
        reviews:"(356 reviews)",
        desc:"Garlicky shrimp in white wine butter sauce",
        prepTime:"10 min",
        cookTime:"15 min",
        serving:"2 people",
        ingredients:[
            "400g large shrimp, peeled",
            "300g linguine pasta",
            "6 cloves garlic, minced",
            "1/2 cup white wine",
            "4 tablespoons butter",
            "2 tablespoons olive oil",
            "Fresh parsley, chopped",
            "Lemon juice and zest",
            "Red pepper flakes",
        ],
        instructions:[
            "Cook linguine according to package directions. Reserve 1 cup pasta water.",
            "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
            "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
            "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
            "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
            "Garnish with parsley, lemon zest, and serve immediately.",
        ],
        nutrition:{
            calories:"520 Kcal",
            carbohydrates:"54g",
            fiber:"3g",
            protein:"36g",
            fat:"18g",
            sodium:"620mg",
        },
        chef:[
            "Don't overcook shrimp - they cook very quickly",
            "Use good quality white wine for best flavor",
            "Toss pasta in sauce for maximum flavor absorption",
            "Add extra lemon for bright, fresh taste",
        ],
        extendedTime:false,

    },
]

var lastRandom; 


document.getElementById("tryRecipe").onclick = function(){
    // console.log(randomIndex) 
    // console.log(meals[randomIndex]) 
    do{
        var randomIndex = Math.floor(Math.random()*meals.length)
    } while(randomIndex == lastRandom)
        lastRandom = randomIndex;
    showMeal(meals[randomIndex])
}

showMeal(meals[0])

function showMeal(meal){
    
    document.getElementById('meal-img').src = meal.imgSrc;
    document.getElementById('meal-name').innerHTML = meal.name;
    document.getElementById('meal-desc').innerHTML = meal.desc;
    document.getElementById('meal-type').innerHTML = meal.type;
    document.getElementById('meal-level').innerHTML = meal.level;
    document.getElementById('meal-rating').innerHTML = meal.rate;
    document.getElementById('meal-reviews').innerHTML = meal.reviews;
    document.getElementById('meal-preptime').innerHTML = meal.prepTime;
    document.getElementById('meal-cooktime').innerHTML = meal.cookTime;
    document.getElementById('meal-serving').innerHTML = meal.serving;

    // var hightHtml ="";
    // for(var i=0; i<meal.ingredients.length ;i++){
    //     hightHtml += `<li>${meal.ingredients[i]}</li>`
    // }
    // document.getElementById("ingredients-tab-pane").innerHTML = hightHtml;

    // var ingredientsHtml = "";
    // for (var i = 0; i < meal.ingredients.length; i++) {
    //     ingredientsHtml += 
    //         `<div class="steps ">${meal.ingredients[i]}</div>`;
    // }
    // document.getElementById("ingredients-tab-pane").innerHTML = ingredientsHtml;

//     const ingredientPs = document.querySelectorAll("#ingredients-tab-pane .steps p");
// ingredientPs.forEach((p, index) => {
//     p.textContent = meal.ingredients[index] || "";
// });

var ingredientsHtml = `<div class="steps rounded-3">`;
for (var i = 0; i < meal.ingredients.length; i++) {
    ingredientsHtml +=
    `
        <div class="d-flex align-items-center gap-2 step-item">
            <div class="num rounded-circle text-white d-flex align-items-center justify-content-center">
                ${i + 1}
            </div>
            <p class="m-0">${meal.ingredients[i]}</p>
        </div>
    `;
}
ingredientsHtml += `</div>`;
document.getElementById("ingredients-tab-pane").innerHTML = ingredientsHtml;

var instructionsHtml = `<div class="instructions">`;
for (var i = 0; i < meal.instructions.length; i++) {
    instructionsHtml +=
    `
        <div class="d-flex align-items-center gap-2 mb-3">
            <div class="number rounded-4 text-white d-flex align-items-center justify-content-center me-2">
                ${i + 1}
            </div>
            <p class="m-0">${meal.instructions[i]}</p>
        </div>
    `;
}
instructionsHtml += `</div>`;
document.getElementById("instructions-tab-pane").innerHTML = instructionsHtml;



var chefHtml = "";
for (var i = 0; i < meal.chef.length; i++) {
    chefHtml +=
    `<div>
        <div class="d-flex align-items-center bg-main tips">
            <div class="rounded-circle check d-flex align-items-center justify-content-center me-2">
                <i class="fa-solid fa-check fa-sm text-white"></i>
            </div>
            <p class="m-0">${meal.chef[i]}</p>
        </div>    
    </div>`;
}
document.getElementById("chef-tab-pane").innerHTML = chefHtml;


document.getElementById("nutrition-tab-pane").innerHTML =`
    <div class="container">
        <div class="row gy-1">
            <div class="col-lg-6 col-md-6  ">
                <div class="d-flex align-items-center justify-content-between nutrition-item mb-4 rounded-4">
                    <div class="d-flex align-items-center gap-2">
                        <div class="cal d-flex align-items-center justify-content-center icon-back rounded-3"">
                            <i class="fa-solid fa-fire main-color"></i>
                        </div>
                        <p class="m-0">Calories</p>
                    </div>
                    <h4>${meal.nutrition.calories}</h4>
                </div>
                <div class="d-flex align-items-center justify-content-between nutrition-item mb-4 rounded-4">
                    <div class="d-flex align-items-center gap-2">
                        <div class="carb d-flex align-items-center justify-content-center icon-back rounded-3"">
                            <i class="fa-solid fa-wheat-awn"></i>
                        </div>
                        <p class="m-0">Carbohydrates</p>
                    </div>
                    <h4>${meal.nutrition.carbohydrates}</h4>
                </div>
                <div class="d-flex align-items-center justify-content-between nutrition-item mb-4 rounded-4">
                    <div class="d-flex align-items-center gap-2">
                        <div class="fiber d-flex align-items-center justify-content-center icon-back rounded-3"">
                            <i class="fa-solid fa-seedling"></i>
                        </div>
                        <p class="m-0">Fiber</p>
                    </div>
                    <h4>${meal.nutrition.fiber}</h4>
                </div>
            </div>
            <div class="col-lg-6 col-md-6 ">
                <div class="d-flex align-items-center justify-content-between nutrition-item mb-4 rounded-4">
                    <div class="d-flex align-items-center gap-2">
                        <div class="protein d-flex align-items-center justify-content-center icon-back rounded-3"">
                            <i class="fa-solid fa-dumbbell"></i>
                        </div>
                        <p class="m-0">Protein</p>
                    </div>
                    <h4>${meal.nutrition.protein}</h4>
                </div>
                <div class="d-flex align-items-center justify-content-between nutrition-item mb-4 rounded-4">
                    <div class="d-flex align-items-center gap-2">
                        <div class="fat d-flex align-items-center justify-content-center icon-back rounded-3"">
                            <i class="fa-solid fa-droplet" ></i>
                        </div>
                        <p class="m-0">Fat</p>
                    </div>
                    <h4>${meal.nutrition.fat}</h4>
                </div>
                <div class="d-flex align-items-center justify-content-between nutrition-item mb-4 rounded-4">
                    <div class="d-flex align-items-center gap-2">
                        <div class="sodium d-flex align-items-center justify-content-center icon-back rounded-3"">
                            <i class="fa-solid fa-cube"></i>
                        </div>
                        <p class="m-0">Sodium</p>
                    </div>
                    <h4>${meal.nutrition.sodium}</h4>
                </div>
            </div>
        </div>
    </div>
    `
    if(meal.extendedTime == true){
        document.getElementById('extend-message').classList.remove('d-none');
        // document.getElementById('extend-message').innerHTML =`This recipe requires more than 45 minutes to prepare. Plan accordingly!`
    }else{
        document.getElementById('extend-message').classList.add('d-none');

    }

}
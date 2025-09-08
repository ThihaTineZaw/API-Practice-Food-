// Random Food Fetch
const foodBtn = document.getElementById("clickmebtn");
const foodBox = document.getElementById("randomFoods");

foodBtn.addEventListener("click", function () {
    const url = "https://www.themealdb.com/api/json/v1/1/random.php";

    fetch(url)
        .then((response) => response.json())
        .then((data) => {
            let ramdomMeal = data.meals[0];

            // Food Elements
            let foodImage = `<div class="text-center"><img src="${ramdomMeal.strMealThumb}" class="mb-4 w-100 img-thumbnail "/></div>`;
            let foodHeader = `<h2 class="text-start mb-4">${ramdomMeal.strMeal}</h2>`;
            let foodCategory = `<h5 class="text-start mb-4">Category: ${ramdomMeal.strCategory}</h5>`;
            let foodArea = `<h5 class="text-start mb-4">Area: ${ramdomMeal.strArea}</h5>`;
            let foodInstructions = `<h5 class="mb-4">Instructions:</h5><p>${ramdomMeal.strInstructions}</p>`;

            // First DIV
            let firstdiv = document.createElement("div");
            firstdiv.classList.add('col', 'col-sm-12', 'col-md-6', 'justify-content-center', 'align-items-center', 'p-3');
            firstdiv.innerHTML = foodImage + foodHeader + foodCategory + foodArea;

            // Second DIV
            let seconddiv = document.createElement("div");
            seconddiv.classList.add('col', 'col-sm-12', 'col-md-6', 'p-3', 'text-white');
            seconddiv.innerHTML = foodInstructions;

            // Append to DOM
            foodBox.innerHTML = "";
            foodBox.appendChild(firstdiv);
            foodBox.appendChild(seconddiv);

            // Ingredients and Measures
            let ingredients = [];
            let measures = [];
            for (let i = 1; i <= 20; i++) {
                if (ramdomMeal[`strIngredient${i}`] && ramdomMeal[`strIngredient${i}`] !== "") {
                    ingredients.push(ramdomMeal[`strIngredient${i}`]);
                    measures.push(ramdomMeal[`strMeasure${i}`] || "");
                }
            }

            // List DIV
            let listDiv = document.createElement("div");
            listDiv.classList.add('mt-4');
            listDiv.innerHTML = `<h3>List Ingredients</h3>`;
            let listUl = document.createElement("ul");
            listUl.classList.add('list-group');

            ingredients.forEach((item, index) => {
                let listItem = `<li class='list-item'>${item} : ${measures[index]}</li>`;
                listUl.innerHTML += listItem;
            });

            listDiv.appendChild(listUl);
            seconddiv.appendChild(listDiv);
        });
});

// Search Meals
$(document).ready(function () {
    let searchResults = [];
    let searchItemList = $('#searhItemList');

    $('#searchInput').on('keyup', function () {
        searchResults = [];
        foodBox.innerHTML = '';
        searchItemList.empty();

        let query = $(this).val().toLowerCase();
        let url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;

        $.ajax({
            url: url,
            type: 'GET'
        })
        .done(function (data) {
                if (data.meals) {
                    searchResults = [];
                    foodBox.innerHTML = '';
                    searchItemList.empty();

                    data.meals.forEach(meal => searchResults.push(meal));

                    // Display Search Results
                    data.meals.forEach(item => {
                        let itemCol = $('<div></div>').addClass('col col-sm-6 col-md-2 mb-4');
                        let itemCard = $('<div></div>').addClass('card h-100 mealCard');
                        let itemImg = $(`<img src="${item.strMealThumb}" class="card-img-top mealImage" alt="${item.strMeal}">`);
                        let mealName = $(`<p>${item.strMeal}</p>`).addClass('mealName').hide();

                        itemCard.append(itemImg, mealName);
                        itemCol.append(itemCard);
                        searchItemList.append(itemCol);
                    });

                    // Hover Effect
                    $('.mealCard').hover(function () {
                        console.log($(this))
                        $(this).find('.mealImage').css({ "transform": "scale(1.05)", "filter": "brightness(0.5)" });
                        $(this).parent().find('.mealName').show();
                    }, function () {
                        $(this).find('.mealImage').css({ "transform": "scale(1)", "filter": "brightness(1)" });
                        $(this).parent().find('.mealName').hide();
                    });
                }
            })
            .fail(function (xhr, status, error) {
                console.log("Error:", error);
            });
    });

    // Click on Meal Card
    $(document).delegate('.mealCard', 'click', function () {
        let currentMealName = $(this).find('.mealName').text().replace(' ', '').toLowerCase();

        searchResults.forEach(meal => {
            let mealName = meal.strMeal.replace(' ', '').toLowerCase();

            if (currentMealName === mealName) {
                // Clear old content
                foodBox.innerHTML = "";

                // Create Food Display
                let firstdiv = document.createElement("div");
                firstdiv.classList.add('col', 'col-sm-12', 'col-md-6', 'justify-content-center', 'align-items-center', 'p-3');
                firstdiv.innerHTML = `<div class="text-center"><img src="${meal.strMealThumb}" class="mb-4 w-100 img-thumbnail "/></div>
                                      <h2 class="text-start mb-4">${meal.strMeal}</h2>
                                      <h5 class="text-start mb-4">Category: ${meal.strCategory}</h5>
                                      <h5 class="text-start mb-4">Area: ${meal.strArea}</h5>`;

                let seconddiv = document.createElement("div");
                seconddiv.classList.add('col', 'col-sm-12', 'col-md-6', 'p-3', 'text-white');
                seconddiv.innerHTML = `<h5 class="mb-4">Instructions:</h5><p>${meal.strInstructions}</p>`;

                // Ingredients List
                let ingredients = [];
                let measures = [];
                for (let i = 1; i <= 20; i++) {
                    if (meal[`strIngredient${i}`] && meal[`strIngredient${i}`] !== "") {
                        ingredients.push(meal[`strIngredient${i}`]);
                        measures.push(meal[`strMeasure${i}`] || "");
                    }
                }

                let listDiv = document.createElement("div");
                listDiv.classList.add('mt-4');
                listDiv.innerHTML = `<h3>List Ingredients</h3>`;
                let listUl = document.createElement("ul");
                listUl.classList.add('list-group');

                ingredients.forEach((item, index) => {
                    let listItem = `<li class='list-item'>${item} : ${measures[index]}</li>`;
                    listUl.innerHTML += listItem;
                });

                listDiv.appendChild(listUl);
                seconddiv.appendChild(listDiv);

                foodBox.appendChild(firstdiv);
                foodBox.appendChild(seconddiv);
            }
        });
    });
});

const foodBtn = document.getElementById("clickmebtn");
const foodBox = document.querySelector(".randomFood");


foodBtn.addEventListener("click", function () {

    const url = "https://www.themealdb.com/api/json/v1/1/random.php";

    fetch(url)
        .then((response) => response.json())
        .then((data) => {
            let ramdomMeal = data.meals[0];
            let foodImage = `<div class="text-center"><img src="${ramdomMeal.strMealThumb}" class="mb-4 w-100 img-thumbnail "/></div>`;
            let foodHeader = `<h2 class="text-start mb-4">${ramdomMeal.strMeal}</h2>`;
            let foodCategory = `<h5 class="text-start mb-4">Category: ${ramdomMeal.strCategory}</h5>`;
            let foodArea = `<h5 class="text-start mb-4">Area: ${ramdomMeal.strArea}</h5>`;
            let foodInstructions = `<h5 class="mb-4">Instructions:</h5><p>${ramdomMeal.strInstructions}</p>`;

            // firstDIV 
            let firstdiv = document.createElement("div");
            firstdiv.classList.add('col', 'col-sm-12', 'col-md-6', 'justify-content-center', 'align-items-center', 'p-3');
            firstdiv.innerHTML = foodImage + foodHeader + foodCategory + foodArea;

            // secondDIV 
            let seconddiv = document.createElement("div");
            seconddiv.classList.add('col', 'col-sm-12', 'col-md-6', 'p-3', 'text-white');
            seconddiv.innerHTML = foodInstructions;;

            // appendTo the DOM 
            foodBox.innerHTML = "";
            foodBox.appendChild(firstdiv);
            foodBox.appendChild(seconddiv);

            // take list ingredient and measure 
            let ingredients = [];
            let measures = [];

            for (let i = 1; i <= 20; i++) {
                if (ramdomMeal[`strIngredient${i}`] != "" && ramdomMeal[`strMeasure${i}`] != null) {
                    ingredients.push(ramdomMeal[`strIngredient${i}`]);
                    measures.push(ramdomMeal[`strMeasure${i}`]);
                }

            }

            // create list and append to the second div
            let listDiv = document.createElement("div");
            listDiv.classList.add('mt-4');
            listDiv.innerHTML = `<h3>List Ingredients</h3>`;
            listUl = document.createElement("ul");
            listUl.classList.add('list-group');
            ingredients.forEach((item, index) => {
                let listItem = `<li class='list-item'>${item} : ${measures[index]}</li>`;
                listUl.innerHTML += listItem;
            });
            listDiv.appendChild(listUl);
            seconddiv.appendChild(listDiv);
        })
});

$(document).ready(function () {

    $('#searchInput').on('keyup', function () {
        let query = $(this).val().toLowerCase();
        console.log(query);

        let url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;

        $.ajax({
            url: url,
            type: 'GET'
        })
            .done(function (data) {
                let searchResults = [];

                data.meals.forEach(meal => {
                    searchResults.push(meal);
                });

                console.log(searchResults);

                let searchItemList = $('#searhItemList');
                searchItemList.html('');
                searchResults.forEach(item => {
                    let itemCol = $('<div></div>').addClass('col col-sm-6 col-md-4 mb-4 ');
                    let itemCard = $(`<div></div>`).addClass('card h-100 mealCard');
                    let itemImg = $(`<img src="${item.strMealThumb}" class="card-img-top mealImage" alt="${item.strMeal}">`);
                    let mealname = $(`<p>${item.strMeal}</p>`).addClass('mealName');
                    itemCard.append(itemImg, mealname);
                    itemCol.append(itemCard);
                    searchItemList.append(itemCol);
                }
                );

                // initially load all meals
                $('.mealImage').hover(function () {
                    $(this).css({
                        "transform": "scale(1.05)",
                        "filter": "brightness(0.5)"
                    });
                    $(this).parent().find('.mealName').show();
                }, function () {
                    $(this).css({
                        "transform": "scale(1)",
                        "filter": "brightness(1)"
                    });
                    $(this).parent().find('.mealName').hide();
                });



            })
            .fail(function (xhr, status, error) {
                console.log("Error:", error);
            });
    });




});


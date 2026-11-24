// ========================================
// VELORA ESTATES
// MAIN JAVASCRIPT
// ========================================


// MOBILE NAVIGATION

const mobileMenu = document.getElementById("mobileMenu");

const mainNav = document.getElementById("mainNav");


if (mobileMenu && mainNav) {

    mobileMenu.addEventListener("click", function () {

        mainNav.classList.toggle("show");

        const icon = mobileMenu.querySelector("i");

        icon.classList.toggle("fa-bars");

        icon.classList.toggle("fa-xmark");

    });

}



// PROPERTY SEARCH

const searchButton = document.getElementById("searchProperties");


if (searchButton) {

    searchButton.addEventListener("click", function () {

        const location = document.getElementById("searchLocation").value;

        const type = document.getElementById("searchType").value;

        const price = document.getElementById("searchPrice").value;


        const params = new URLSearchParams();


        if (location) {

            params.set("location", location);

        }


        if (type) {

            params.set("type", type);

        }


        if (price) {

            params.set("maxPrice", price);

        }


        window.location.href = "properties.html?" + params.toString();

    });

}



// PROPERTY FAVOURITES

function getFavourites() {

    return JSON.parse(
        localStorage.getItem("velora_favourites") || "[]"
    );

}


function saveFavourites(favourites) {

    localStorage.setItem(
        "velora_favourites",
        JSON.stringify(favourites)
    );

}


function initialiseFavourites() {

    const favouriteButtons = document.querySelectorAll(".favorite-btn");

    const favourites = getFavourites();


    favouriteButtons.forEach((button, index) => {

        const card = button.closest(".property-card");

        const link = card?.querySelector(".property-bottom a");

        const propertyId = link?.href
            ? new URL(link.href).searchParams.get("id")
            : String(index + 1);


        if (favourites.includes(propertyId)) {

            button.classList.add("active");

            button.innerHTML = '<i class="fas fa-heart"></i>';

        }


        button.addEventListener("click", function () {

            let updated = getFavourites();


            if (updated.includes(propertyId)) {

                updated = updated.filter(id => id !== propertyId);

                button.classList.remove("active");

                button.innerHTML = '<i class="far fa-heart"></i>';

            } else {

                updated.push(propertyId);

                button.classList.add("active");

                button.innerHTML = '<i class="fas fa-heart"></i>';

            }


            saveFavourites(updated);

        });

    });

}


document.addEventListener("DOMContentLoaded", function () {

    initialiseFavourites();

});

// MOBILE DROPDOWN MENUS

document.querySelectorAll(".nav-dropdown > .dropdown-trigger")
.forEach(trigger => {

    trigger.addEventListener("click", function(e) {

        if (window.innerWidth <= 768) {

            e.preventDefault();

            const dropdown = this.parentElement;

            dropdown.classList.toggle("open");

        }

    });

});
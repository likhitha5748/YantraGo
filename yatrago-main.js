/* =========================================================
   YATRAGO MAIN JAVASCRIPT
   PART 1 — DESTINATION DATA
========================================================= */


/* =========================================
   DESTINATION DATABASE
========================================= */

const plannerDestinations = [

    {
        name: "Goa",
        state: "Goa",
        category: "Beach",
        style: "beach",
        budget: 12000,
        rating: 4.8,
        description:
            "Golden beaches, Portuguese heritage, vibrant nightlife and relaxed coastal experiences.",
        image:
            "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=90"
    },


    {
        name: "Manali",
        state: "Himachal Pradesh",
        category: "Mountains",
        style: "mountain",
        budget: 10000,
        rating: 4.7,
        description:
            "Snowy mountains, scenic valleys, adventure activities and peaceful Himalayan views.",
        image:
            "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1400&q=90"
    },


    {
        name: "Kerala",
        state: "Kerala",
        category: "Nature",
        style: "nature",
        budget: 15000,
        rating: 4.9,
        description:
            "Backwaters, tea plantations, tropical landscapes and unforgettable local experiences.",
        image:
            "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=90"
    },


    {
        name: "Jaipur",
        state: "Rajasthan",
        category: "Heritage",
        style: "heritage",
        budget: 9000,
        rating: 4.8,
        description:
            "Royal palaces, colourful streets, historic forts and the timeless culture of Rajasthan.",
        image:
            "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=90"
    },


    {
        name: "Rishikesh",
        state: "Uttarakhand",
        category: "Spiritual",
        style: "spiritual",
        budget: 8000,
        rating: 4.7,
        description:
            "Yoga, spirituality, river adventures and peaceful views beside the Ganges.",
        image:
            "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1400&q=90"
    },


    {
        name: "Ooty",
        state: "Tamil Nadu",
        category: "Nature",
        style: "nature",
        budget: 11000,
        rating: 4.6,
        description:
            "Rolling hills, misty mornings, tea gardens and peaceful mountain escapes.",
        image:
            "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1400&q=90"
    },


    {
        name: "Varanasi",
        state: "Uttar Pradesh",
        category: "Spiritual",
        style: "spiritual",
        budget: 7000,
        rating: 4.8,
        description:
            "Ancient ghats, spiritual traditions, Ganga aarti and one of India's oldest living cities.",
        image:
            "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1400&q=90"
    },


    {
        name: "Ladakh",
        state: "Ladakh",
        category: "Mountains",
        style: "mountain",
        budget: 18000,
        rating: 4.9,
        description:
            "High mountain passes, dramatic landscapes, monasteries and unforgettable road journeys.",
        image:
            "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&w=1400&q=90"
    }

];
/* =========================================================
   PART 2 — DESTINATIONS PAGE
========================================================= */


/* =========================================
   GET DESTINATIONS PAGE ELEMENTS
========================================= */

const destinationCatalog =
    document.getElementById(
        "destinationCatalog"
    );

const destinationSearch =
    document.getElementById(
        "destinationSearch"
    );

const destinationCount =
    document.getElementById(
        "destinationCount"
    );

const noDestinations =
    document.getElementById(
        "noDestinations"
    );

const destinationFilters =
    document.querySelectorAll(
        ".destination-filter"
    );


/* =========================================
   CURRENT FILTER
========================================= */

let currentDestinationFilter = "all";


/* =========================================
   DISPLAY DESTINATIONS
========================================= */

function displayDestinations() {

    if (!destinationCatalog) {
        return;
    }


    const searchText =
        destinationSearch
            ? destinationSearch.value
                .toLowerCase()
                .trim()
            : "";


    const filteredDestinations =
        plannerDestinations.filter(
            function (destination) {

                const matchesCategory =
                    currentDestinationFilter === "all"
                    ||
                    destination.style ===
                    currentDestinationFilter;


                const matchesSearch =
                    destination.name
                        .toLowerCase()
                        .includes(searchText)
                    ||
                    destination.state
                        .toLowerCase()
                        .includes(searchText)
                    ||
                    destination.category
                        .toLowerCase()
                        .includes(searchText);


                return (
                    matchesCategory &&
                    matchesSearch
                );

            }
        );


    /* UPDATE DESTINATION COUNT */

    if (destinationCount) {

        destinationCount.textContent =
            filteredDestinations.length +
            (
                filteredDestinations.length === 1
                    ? " destination"
                    : " destinations"
            );

    }


    /* NO RESULTS */

    if (!filteredDestinations.length) {

        destinationCatalog.innerHTML = "";


        if (noDestinations) {

            noDestinations.style.display =
                "block";

        }


        return;

    }


    if (noDestinations) {

        noDestinations.style.display =
            "none";

    }


    /* CREATE DESTINATION CARDS */

    destinationCatalog.innerHTML =
        filteredDestinations.map(
            function (destination) {

                return `

                    <article
                        class="catalog-card"
                        data-place="${destination.name}"
                    >

                        <div
                            class="catalog-image"
                            style="
                                background-image:
                                url('${destination.image}');
                            "
                        >

                            <span
                                class="catalog-category"
                            >
                                ${destination.category}
                            </span>

                        </div>


                        <div
                            class="catalog-content"
                        >

                            <h3>
                                ${destination.name}
                            </h3>


                            <div
                                class="catalog-state"
                            >
                                📍 ${destination.state}
                            </div>


                            <p
                                class="catalog-description"
                            >
                                ${destination.description}
                            </p>


                            <div
                                class="catalog-bottom"
                            >

                                <span
                                    class="catalog-price"
                                >
                                    From ₹${destination.budget.toLocaleString("en-IN")}
                                </span>


                                <span
                                    class="catalog-rating"
                                >
                                    ★ ${destination.rating}
                                </span>

                            </div>

                        </div>

                    </article>

                `;

            }
        ).join("");


    /* =====================================
       CARD CLICK EVENTS
    ===================================== */

    const catalogCards =
        destinationCatalog.querySelectorAll(
            ".catalog-card"
        );


    catalogCards.forEach(
        function (card) {

            card.addEventListener(
                "click",
                function () {

                    const place =
                        card.dataset.place;


                    openDestination(place);

                }
            );

        }
    );

}


/* =========================================
   SEARCH EVENT
========================================= */

if (destinationSearch) {

    destinationSearch.addEventListener(
        "input",
        function () {

            displayDestinations();

        }
    );

}


/* =========================================
   FILTER EVENTS
========================================= */

destinationFilters.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                currentDestinationFilter =
                    button.dataset.filter;


                destinationFilters.forEach(
                    function (filterButton) {

                        filterButton.classList.remove(
                            "active"
                        );

                    }
                );


                button.classList.add(
                    "active"
                );


                displayDestinations();

            }
        );

    }
);


/* =========================================
   INITIAL DISPLAY
========================================= */

displayDestinations();
/* =========================================================
   PART 3 — DESTINATION DETAILS PAGE
========================================================= */


/* =========================================
   OPEN DESTINATION DETAILS
========================================= */

function openDestination(place) {

    window.location.href =
        "destination-details.html?place=" +
        encodeURIComponent(place);

}


/* =========================================
   GET DETAILS PAGE ELEMENTS
========================================= */

const detailsHero =
    document.getElementById(
        "detailsHero"
    );

const detailsName =
    document.getElementById(
        "detailsName"
    );

const detailsState =
    document.getElementById(
        "detailsState"
    );

const detailsCategory =
    document.getElementById(
        "detailsCategory"
    );

const detailsTitle =
    document.getElementById(
        "detailsTitle"
    );

const detailsDescription =
    document.getElementById(
        "detailsDescription"
    );

const detailsBudget =
    document.getElementById(
        "detailsBudget"
    );

const detailsRating =
    document.getElementById(
        "detailsRating"
    );

const detailsStyle =
    document.getElementById(
        "detailsStyle"
    );

const planTripButton =
    document.getElementById(
        "planTripButton"
    );


/* =========================================
   LOAD SELECTED DESTINATION
========================================= */

function loadDestinationDetails() {

    if (!detailsHero) {

        return;

    }


    const urlParameters =
        new URLSearchParams(
            window.location.search
        );


    const selectedPlace =
        urlParameters.get("place");


    if (!selectedPlace) {

        return;

    }


    const destination =
        plannerDestinations.find(
            function (place) {

                return (
                    place.name.toLowerCase() ===
                    selectedPlace.toLowerCase()
                );

            }
        );


    if (!destination) {

        return;

    }


    /* HERO IMAGE */

    detailsHero.style.backgroundImage =
        `
        linear-gradient(
            90deg,
            rgba(5, 27, 20, 0.85),
            rgba(5, 27, 20, 0.20)
        ),
        url("${destination.image}")
        `;


    /* NAME */

    if (detailsName) {

        detailsName.textContent =
            destination.name;

    }


    /* STATE */

    if (detailsState) {

        detailsState.textContent =
            destination.state;

    }


    /* CATEGORY */

    if (detailsCategory) {

        detailsCategory.textContent =
            destination.category.toUpperCase();

    }


    /* TITLE */

    if (detailsTitle) {

        detailsTitle.innerHTML =
            `Discover the magic of <em>${destination.name}.</em>`;

    }


    /* DESCRIPTION */

    if (detailsDescription) {

        detailsDescription.textContent =
            destination.description;

    }


    /* BUDGET */

    if (detailsBudget) {

        detailsBudget.textContent =
            "₹" +
            destination.budget.toLocaleString(
                "en-IN"
            );

    }


    /* RATING */

    if (detailsRating) {

        detailsRating.textContent =
            "★ " +
            destination.rating;

    }


    /* STYLE */

    if (detailsStyle) {

        detailsStyle.textContent =
            destination.category;

    }


    /* PLAN THIS TRIP BUTTON */

    if (planTripButton) {

        planTripButton.href =
            "planner.html?destination=" +
            encodeURIComponent(
                destination.name
            );

    }


    /* PAGE TITLE */

    document.title =
        destination.name +
        " | YatraGo";

}


/* =========================================
   RUN DETAILS PAGE
========================================= */

loadDestinationDetails();
/* =========================================================
   PART 4 — TRIP PLANNER
========================================================= */


/* =========================================
   GET PLANNER ELEMENTS
========================================= */

const tripPlannerForm =
    document.getElementById(
        "tripPlannerForm"
    );

const tripBudget =
    document.getElementById(
        "tripBudget"
    );

const tripDays =
    document.getElementById(
        "tripDays"
    );

const tripTravellers =
    document.getElementById(
        "tripTravellers"
    );

const plannerResults =
    document.getElementById(
        "plannerResults"
    );

const plannerResultInfo =
    document.getElementById(
        "plannerResultInfo"
    );


/* =========================================
   LOAD DESTINATION FROM DETAILS PAGE
========================================= */

function loadPlannerDestination() {

    if (!tripPlannerForm) {

        return;

    }


    const urlParameters =
        new URLSearchParams(
            window.location.search
        );


    const selectedDestination =
        urlParameters.get(
            "destination"
        );


    if (!selectedDestination) {

        return;

    }


    const destination =
        plannerDestinations.find(
            function (place) {

                return (
                    place.name.toLowerCase() ===
                    selectedDestination.toLowerCase()
                );

            }
        );


    if (!destination) {

        return;

    }


    /*
        Automatically select
        the travel style
    */

    const styleOption =
        document.querySelector(
            `input[name="travelStyle"][value="${destination.style}"]`
        );


    if (styleOption) {

        styleOption.checked = true;

    }


    /*
        Show selected destination
    */

    if (plannerResultInfo) {

        plannerResultInfo.textContent =
            "Planning your trip to " +
            destination.name +
            ". Add your budget and trip details.";

    }

}


loadPlannerDestination();


/* =========================================
   FIND MATCHING DESTINATIONS
========================================= */

function findTripDestinations(
    budget,
    travellers,
    style
) {

    const budgetPerTraveller =
        budget / travellers;


    /*
        First try:
        Same style + within budget
    */

    let matches =
        plannerDestinations.filter(
            function (destination) {

                return (
                    destination.style === style &&
                    destination.budget <= budgetPerTraveller
                );

            }
        );


    /*
        If no exact match,
        show destinations closest to budget
    */

    if (!matches.length) {

        matches =
            plannerDestinations.filter(
                function (destination) {

                    return (
                        destination.budget <=
                        budgetPerTraveller * 1.5
                    );

                }
            );

    }


    /*
        If still no match,
        show cheapest destinations
    */

    if (!matches.length) {

        matches =
            [...plannerDestinations];

    }


    return matches
        .sort(
            function (a, b) {

                const differenceA =
                    Math.abs(
                        a.budget -
                        budgetPerTraveller
                    );

                const differenceB =
                    Math.abs(
                        b.budget -
                        budgetPerTraveller
                    );

                return differenceA - differenceB;

            }
        )
        .slice(0, 6);

}


/* =========================================
   DISPLAY PLANNER RESULTS
========================================= */

function displayPlannerResults(
    results,
    budget,
    days,
    travellers,
    style
) {

    if (!plannerResults) {

        return;

    }


    if (!results.length) {

        plannerResults.innerHTML =
            `

            <div class="planner-empty-result">

                <h3>
                    No perfect match yet.
                </h3>

                <p>
                    Try increasing your budget
                    or selecting another travel style.
                </p>

            </div>

            `;


        return;

    }


    plannerResults.innerHTML =
        results.map(
            function (destination) {

                return `

                <article
                    class="planner-result-card"
                >

                    <div
                        class="planner-result-image"
                        style="
                            background-image:
                            url('${destination.image}');
                        "
                    >

                        <span>
                            ${destination.category}
                        </span>

                    </div>


                    <div
                        class="planner-result-content"
                    >

                        <h3>
                            ${destination.name}
                        </h3>


                        <p class="planner-result-state">

                            📍 ${destination.state}

                        </p>


                        <p class="planner-result-description">

                            ${destination.description}

                        </p>


                        <div class="planner-result-meta">

                            <span>

                                ₹${destination.budget.toLocaleString("en-IN")}

                            </span>


                            <span>

                                ★ ${destination.rating}

                            </span>

                        </div>


                        <button
                            type="button"
                            class="planner-view-button"
                            onclick="
                                openDestination(
                                    '${destination.name}'
                                )
                            "
                        >

                            View destination →

                        </button>

                    </div>

                </article>

                `;

            }
        ).join("");

}


/* =========================================
   PLANNER FORM SUBMIT
========================================= */

if (tripPlannerForm) {

    tripPlannerForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const budget =
                Number(
                    tripBudget.value
                );


            const days =
                Number(
                    tripDays.value
                );


            const travellers =
                Number(
                    tripTravellers.value
                );


            const selectedStyle =
                document.querySelector(
                    'input[name="travelStyle"]:checked'
                );


            if (!selectedStyle) {

                return;

            }


            const style =
                selectedStyle.value;


            const results =
                findTripDestinations(
                    budget,
                    travellers,
                    style
                );


            if (plannerResultInfo) {

                plannerResultInfo.textContent =
                    results.length +
                    (
                        results.length === 1
                            ? " destination matches"
                            : " destinations match"
                    ) +
                    " your ₹" +
                    budget.toLocaleString(
                        "en-IN"
                    ) +
                    " budget for " +
                    days +
                    " days and " +
                    travellers +
                    (
                        travellers === 1
                            ? " traveller."
                            : " travellers."
                    );

            }


            displayPlannerResults(
                results,
                budget,
                days,
                travellers,
                style
            );


            /*
                Scroll to results
            */

            const resultsSection =
                document.getElementById(
                    "plannerResultsSection"
                );


            if (resultsSection) {

                resultsSection.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }
    );

}
/* =========================================================
   PART 5 — AUTHENTICATION
========================================================= */


/* =========================================
   GET AUTH ELEMENTS
========================================= */

const signupForm =
    document.getElementById(
        "signupForm"
    );

const loginForm =
    document.getElementById(
        "loginForm"
    );

const signupMessage =
    document.getElementById(
        "signupMessage"
    );

const loginMessage =
    document.getElementById(
        "loginMessage"
    );


/* =========================================
   CREATE ACCOUNT
========================================= */

if (signupForm) {

    signupForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document.getElementById(
                    "signupName"
                ).value.trim();


            const email =
                document.getElementById(
                    "signupEmail"
                ).value
                    .trim()
                    .toLowerCase();


            const password =
                document.getElementById(
                    "signupPassword"
                ).value;


            const confirmPassword =
                document.getElementById(
                    "confirmPassword"
                ).value;


            /* CHECK PASSWORD */

            if (
                password !== confirmPassword
            ) {

                if (signupMessage) {

                    signupMessage.textContent =
                        "Passwords do not match.";

                }

                return;

            }


            /* CHECK EXISTING USER */

            const existingUser =
                localStorage.getItem(
                    "yatragoUser"
                );


            if (existingUser) {

                const user =
                    JSON.parse(
                        existingUser
                    );


                if (
                    user.email === email
                ) {

                    if (signupMessage) {

                        signupMessage.textContent =
                            "An account with this email already exists.";

                    }

                    return;

                }

            }


            /* SAVE USER */

            const user = {

                name: name,

                email: email,

                password: password

            };


            localStorage.setItem(
                "yatragoUser",
                JSON.stringify(user)
            );


            if (signupMessage) {

                signupMessage.textContent =
                    "Account created successfully! Redirecting to login...";

            }


            /* REDIRECT */

            setTimeout(
                function () {

                    window.location.href =
                        "login.html";

                },
                1200
            );

        }
    );

}


/* =========================================
   LOGIN
========================================= */

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const email =
                document.getElementById(
                    "loginEmail"
                ).value
                    .trim()
                    .toLowerCase();


            const password =
                document.getElementById(
                    "loginPassword"
                ).value;


            const savedUser =
                localStorage.getItem(
                    "yatragoUser"
                );


            if (!savedUser) {

                if (loginMessage) {

                    loginMessage.textContent =
                        "No account found. Please create an account first.";

                }

                return;

            }


            const user =
                JSON.parse(
                    savedUser
                );


            if (
                user.email === email &&
                user.password === password
            ) {

                localStorage.setItem(
                    "yatragoLoggedIn",
                    "true"
                );


                if (loginMessage) {

                    loginMessage.textContent =
                        "Login successful! Redirecting...";

                }


                setTimeout(
                    function () {

                        window.location.href =
                            "dashboard.html";

                    },
                    1000
                );

            }

            else {

                if (loginMessage) {

                    loginMessage.textContent =
                        "Incorrect email or password.";

                }

            }

        }
    );

}
/* =========================================================
   PART 6 — DASHBOARD
========================================================= */


/* =========================================
   GET DASHBOARD ELEMENTS
========================================= */

const dashboardUserName =
    document.getElementById(
        "dashboardUserName"
    );

const savedPlacesCount =
    document.getElementById(
        "savedPlacesCount"
    );

const dashboardSavedDestinations =
    document.getElementById(
        "dashboardSavedDestinations"
    );

const dashboardEmpty =
    document.getElementById(
        "dashboardEmpty"
    );

const logoutButton =
    document.getElementById(
        "logoutButton"
    );


/* =========================================
   LOAD DASHBOARD
========================================= */

function loadDashboard() {

    /*
        Only run on dashboard page
    */

    if (!dashboardUserName) {

        return;

    }


    /*
        Check login
    */

    const isLoggedIn =
        localStorage.getItem(
            "yatragoLoggedIn"
        );


    if (isLoggedIn !== "true") {

        window.location.href =
            "login.html";

        return;

    }


    /*
        Get user details
    */

    const savedUser =
        localStorage.getItem(
            "yatragoUser"
        );


    if (savedUser) {

        const user =
            JSON.parse(savedUser);


        dashboardUserName.textContent =
            user.name || "Traveller";

    }


    /*
        Load saved destinations
    */

    const savedPlaces =
        JSON.parse(
            localStorage.getItem(
                "yatragoSavedPlaces"
            )
        ) || [];


    /*
        Update count
    */

    if (savedPlacesCount) {

        savedPlacesCount.textContent =
            savedPlaces.length;

    }


    /*
        Find destination data
    */

    const savedDestinations =
        plannerDestinations.filter(
            function (destination) {

                return savedPlaces.includes(
                    destination.name
                );

            }
        );


    /*
        Show empty message
    */

    if (!savedDestinations.length) {

        if (dashboardEmpty) {

            dashboardEmpty.style.display =
                "block";

        }


        if (dashboardSavedDestinations) {

            dashboardSavedDestinations.innerHTML =
                "";

        }


        return;

    }


    /*
        Hide empty message
    */

    if (dashboardEmpty) {

        dashboardEmpty.style.display =
            "none";

    }


    /*
        Display saved destinations
    */

    if (dashboardSavedDestinations) {

        dashboardSavedDestinations.innerHTML =
            savedDestinations.map(
                function (destination) {

                    return `

                    <article
                        class="dashboard-destination-card"
                    >

                        <div
                            class="dashboard-destination-image"
                            style="
                                background-image:
                                url('${destination.image}');
                            "
                        ></div>


                        <div
                            class="dashboard-destination-content"
                        >

                            <span>
                                ${destination.category}
                            </span>


                            <h3>
                                ${destination.name}
                            </h3>


                            <p>
                                📍 ${destination.state}
                            </p>


                            <button
                                type="button"
                                onclick="
                                    openDestination(
                                        '${destination.name}'
                                    )
                                "
                            >

                                View destination →

                            </button>

                        </div>

                    </article>

                    `;

                }
            ).join("");

    }

}


/* =========================================
   RUN DASHBOARD
========================================= */

loadDashboard();


/* =========================================
   LOGOUT
========================================= */

if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        function () {

            localStorage.removeItem(
                "yatragoLoggedIn"
            );


            window.location.href =
                "yatrago-home.html";

        }
    );

}
/* =========================================================
   PART 7 — FAVOURITE DESTINATIONS
========================================================= */


/* =========================================
   GET SAVED PLACES
========================================= */

function getSavedPlaces() {

    return JSON.parse(
        localStorage.getItem(
            "yatragoSavedPlaces"
        )
    ) || [];

}


/* =========================================
   SAVE / REMOVE DESTINATION
========================================= */

function toggleFavourite(place) {

    let savedPlaces =
        getSavedPlaces();


    if (
        savedPlaces.includes(place)
    ) {

        savedPlaces =
            savedPlaces.filter(
                function (savedPlace) {

                    return (
                        savedPlace !== place
                    );

                }
            );

    }

    else {

        savedPlaces.push(place);

    }


    localStorage.setItem(
        "yatragoSavedPlaces",
        JSON.stringify(savedPlaces)
    );


    displayDestinations();

}
/* =========================================================
   ADMIN LOGIN
========================================================= */

const adminLoginForm =
    document.getElementById(
        "adminLoginForm"
    );


if (adminLoginForm) {

    adminLoginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const adminEmail =
                document
                    .getElementById(
                        "adminEmail"
                    )
                    .value
                    .trim();


            const adminPassword =
                document
                    .getElementById(
                        "adminPassword"
                    )
                    .value;


            const adminLoginMessage =
                document.getElementById(
                    "adminLoginMessage"
                );


            /*
                CHANGE THESE CREDENTIALS
                TO YOUR OWN ADMIN LOGIN
            */

            const correctAdminEmail =
                "admin@yatrago.com";


            const correctAdminPassword =
                "admin123";


            if (
                adminEmail === correctAdminEmail &&
                adminPassword === correctAdminPassword
            ) {

                localStorage.setItem(
                    "yatragoAdminLoggedIn",
                    "true"
                );


                if (adminLoginMessage) {

                    adminLoginMessage.textContent =
                        "Login successful. Opening dashboard...";

                }


                setTimeout(
                    function () {

                        window.location.href =
                            "admin-dashboard.html";

                    },
                    500
                );

            }

            else {

                if (adminLoginMessage) {

                    adminLoginMessage.textContent =
                        "Incorrect admin email or password.";

                }

            }

        }
    );

}


/* =========================================================
   ADMIN DASHBOARD ACCESS CHECK
========================================================= */

const adminDashboard =
    document.querySelector(
        ".admin-dashboard-page"
    );


if (adminDashboard) {

    const adminLoggedIn =
        localStorage.getItem(
            "yatragoAdminLoggedIn"
        );


    if (adminLoggedIn !== "true") {

        window.location.href =
            "admin-login.html";

    }

}


/* =========================================================
   ADMIN LOGOUT
========================================================= */

const adminLogoutButton =
    document.getElementById(
        "adminLogoutButton"
    );


if (adminLogoutButton) {

    adminLogoutButton.addEventListener(
        "click",
        function () {

            localStorage.removeItem(
                "yatragoAdminLoggedIn"
            );


            window.location.href =
                "admin-login.html";

        }
    );

}
/* =========================================================
   ADMIN DASHBOARD DATA
========================================================= */

const adminUsersTable =
    document.getElementById(
        "adminUsersTable"
    );

const adminNoUsers =
    document.getElementById(
        "adminNoUsers"
    );

const adminUserCount =
    document.getElementById(
        "adminUserCount"
    );

const adminUsersBadge =
    document.getElementById(
        "adminUsersBadge"
    );

const adminSavedPlacesCount =
    document.getElementById(
        "adminSavedPlacesCount"
    );


if (adminUsersTable) {


    /* GET REGISTERED USER */

    const savedUser =
        localStorage.getItem(
            "yatragoUser"
        );


    let registeredUsers = [];


    if (savedUser) {

        const user =
            JSON.parse(savedUser);


        registeredUsers.push(user);

    }


    /* GET SAVED PLACES */

    const savedPlaces =
        JSON.parse(
            localStorage.getItem(
                "yatragoSavedPlaces"
            )
        ) || [];


    /* UPDATE USER COUNT */

    if (adminUserCount) {

        adminUserCount.textContent =
            registeredUsers.length;

    }


    /* UPDATE USERS BADGE */

    if (adminUsersBadge) {

        adminUsersBadge.textContent =
            registeredUsers.length +
            (
                registeredUsers.length === 1
                    ? " USER"
                    : " USERS"
            );

    }


    /* UPDATE SAVED PLACES COUNT */

    if (adminSavedPlacesCount) {

        adminSavedPlacesCount.textContent =
            savedPlaces.length;

    }


    /* NO USERS */

    if (!registeredUsers.length) {

        if (adminNoUsers) {

            adminNoUsers.style.display =
                "block";

        }


        adminUsersTable.innerHTML = "";

    }


    /* DISPLAY USERS */

    else {

        if (adminNoUsers) {

            adminNoUsers.style.display =
                "none";

        }


        adminUsersTable.innerHTML =
            registeredUsers.map(
                function (user) {

                    return `

                        <tr>

                            <td>
                                ${user.name || "User"}
                            </td>


                            <td>
                                ${user.email || "-"}
                            </td>


                            <td>
                                ${savedPlaces.length}
                            </td>


                            <td>

                                <span
                                    class="admin-user-status"
                                >
                                    ACTIVE
                                </span>

                            </td>

                        </tr>

                    `;

                }
            ).join("");

    }

}
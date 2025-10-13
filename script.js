let saleSctionEl = document.getElementById('saleSction');
let bookmarkSectionEL = document.getElementById("bookmarkSection");
let mostInstalledEl = document.getElementById("mostInstalled");
let categorySectionEl = document.getElementById("categorySection");
let categoryForm = document.getElementById("categoryForm");
let selectCategoryEl = document.getElementById("selectCategory");


// today's deal games
let saleContent = [{
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/582160/header.jpg?t=1754587923",
        title: "Assassin's Creed",
        originalprice: 1500,
        discountPrice: 370,
        uniqueId: 1
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1364780/header.jpg?t=1754370603",
        title: "Street Fighter 6",
        originalprice: 1200,
        discountPrice: 300,
        uniqueId: 2
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3059520/37f833ca5bd3d5c3eec2b411131f3e00f580bbe7/header.jpg?t=1755092689",
        title: "F1® 25",
        originalprice: 1000,
        discountPrice: 250,
        uniqueId: 3
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com//store_item_assets/steam/apps/1203620/e67cd0b0a988dd61beaf0c9f0782ba0dcc23e0fa/header.jpg?t=1753813743",
        title: "Enshrouded",
        originalprice: 500,
        discountPrice: 125,
        uniqueId: 4
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com//store_item_assets/steam/apps/3228590/a07dcb404e4cd85960e49d876a57964f291fdd40/header_alt_assets_1.jpg?t=1755808229",
        title: "Deadzone: Rogue",
        originalprice: 2000,
        discountPrice: 500,
        uniqueId: 5
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com//store_item_assets/steam/apps/2440510/header.jpg?t=1747073895",
        title: "Forza Motorsport",
        originalprice: 4000,
        discountPrice: 1000,
        uniqueId: 6
    }
];

let mostInstalledList = [{
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/730/header.jpg?t=1749053861",
        title: "Counter-Strike 2",
        uniqueId: 7
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/553850/6a629d747768128d768a7e05a042adeb558d1f85/header.jpg?t=1756194675",
        title: "HELLDIVERS 2",
        uniqueId: 8
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/570/header.jpg?t=1754434028",
        title: "Dota 2",
        uniqueId: 9
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3527290/47d49076d283d481c2057cfe5474294059c3264b/header_alt_assets_0.jpg?t=1754999459",
        title: "PEAK",
        uniqueId: 10
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/230410/9ca5eafdcbb2061f1abf2f8b25b31a301e12dced/header.jpg?t=1756157950",
        title: "Warframe",
        uniqueId: 11
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3472040/f7e126add75c3b09779b44cd349be93d31b0a80b/header.jpg?t=1754402819",
        title: "NBA 2K26",
        uniqueId: 12
    }
]

// Random Games Lists
let randomGamesList = [{
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1938090/06107605348820087bb51ca89ed620c22fe559aa/header.jpg?t=1756159653",
        title: "Call of Duty",
        uniqueId: 13
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1812860/402c8e0fb372c53d694589d346e0f7bdc94ff9bc/header.jpg?t=1756107050",
        title: "Dice Gambit",
        uniqueId: 14
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1617400/ff813f6e29cab6dd44be17e546437853cb388d2a/header.jpg?t=1755804502",
        title: "The Bazaar",
        uniqueId: 15
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2915380/7e8b2b21cc991ba5b73a0e08740eaff97301433f/header_alt_assets_1.jpg?t=1756121187",
        title: "Ways of Alchemy",
        uniqueId: 16
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3325500/header.jpg?t=1755724040",
        title: "Worldwide Rush",
        uniqueId: 17
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3769130/320ecc31730377d03c319b411fbf9ee95908d3c2/header.jpg?t=1756203201",
        title: "Keep on Mining!",
        uniqueId: 18
    }
];

// Racing Games List
let racingGamesList = [{
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/284160/header.jpg?t=1743607220",
        title: "BeamNG.drive",
        uniqueId: 19
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/244210/header.jpg?t=1754985171",
        title: "Assetto Corsa",
        uniqueId: 20
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1465360/header.jpg?t=1749718729",
        title: "SnowRunner",
        uniqueId: 21
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/655500/header.jpg?t=1700586164",
        title: "MX Bikes",
        uniqueId: 22
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/493490/header.jpg?t=1698810885",
        title: "City Car Driving",
        uniqueId: 23
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2698940/header.jpg?t=1752255310",
        title: "The Crew Motorfest",
        uniqueId: 24
    }
];


let actionGamesList = [{
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/578080/841ea38bc58cabb70aef65365cf50bc2d79329d9/header.jpg?t=1746590920",
        title: "PUBG: BATTLEGROUNDS",
        uniqueId: 25
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/990080/a3cdc6f40d97df8ac993679c2dd1edeb5222421e/header.jpg?t=1753912780",
        title: "Hogwarts Legacy",
        uniqueId: 26
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/230410/9ca5eafdcbb2061f1abf2f8b25b31a301e12dced/header.jpg?t=1756222136",
        title: "Warframe",
        uniqueId: 27
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1172470/eafea59b59bc43fdfe4c7baeeadf45f26a4872b7/header.jpg?t=1754578148",
        title: "Apex Legends",
        uniqueId: 28
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg?t=1753979045",
        title: "Grand Theft Auto V",
        uniqueId: 29
    },
    {
        imgUrl: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2767030/34c340f0d6b991624a4b6330af2f4565eacd3a0a/header.jpg?t=1754651935",
        title: "Marvel Rivals",
        uniqueId: 30
    }
];



function getBookmarkedListFromLocalStorage() {
    let savedBookmarkList = localStorage.getItem("bookedList");
    let parsedBookmarkList = JSON.parse(savedBookmarkList);

    if (parsedBookmarkList === null) {
        return [];
    } else {
        return parsedBookmarkList;
    }
}

let bookmarkedList = getBookmarkedListFromLocalStorage();

function displayUniqueId(titleId, imageId) {
    let titleEl = document.getElementById(titleId);
    let imageEl = document.getElementById(imageId);

    // Current list from localStorage
    let bookmarkedList = getBookmarkedListFromLocalStorage();

    // Check if already bookmarked
    let isAlreadyBookmarked = false;
    for (let game of bookmarkedList) {
        if (game.title === titleEl.textContent) {
            isAlreadyBookmarked = true;
            break; // mil gaya toh loop stop
        }
    }

    if (isAlreadyBookmarked) {
        alert("⚠️ Already Bookmarked");
        return; // stop further execution
    }


    let bookmarkedObject = {
        imgUrl: imageEl.src,
        title: titleEl.textContent,
        uniqueId: (bookmarkedList.length + 1) + "bookmark",
    };

    bookmarkedList.push(bookmarkedObject);
    let strinifiedBookmarkList = JSON.stringify(bookmarkedList);
    localStorage.setItem("bookedList", strinifiedBookmarkList);
}


// code for today's deal section.....
function createAndAppendSale(eachElement) {
    let {
        imgUrl,
        title,
        originalprice,
        discountPrice,
        uniqueId
    } = eachElement;
    let imageId = uniqueId + "image";
    let titleId = uniqueId + "title";
    let buttonId = uniqueId + "button";

    let mainRootEL = document.createElement("div");
    mainRootEL.classList.add("col-12", "col-md-6", "col-lg-4", "mt-3");

    let gameContainer = document.createElement("div");
    gameContainer.classList.add("game-container");

    let imgElement = document.createElement("img");
    imgElement.src = imgUrl;
    imgElement.id = imageId;
    imgElement.alt = "game";
    imgElement.classList.add("w-100");

    gameContainer.appendChild(imgElement);

    let dealBottomContainer = document.createElement("div");
    dealBottomContainer.classList.add("d-flex", "flex-row", "p-2");

    let textContainer = document.createElement("div");
    textContainer.classList.add("mr-auto");

    let titleElement = document.createElement("h1");
    titleElement.classList.add("game-name");
    titleElement.textContent = title;
    titleElement.id = titleId;
    textContainer.appendChild(titleElement);
    dealBottomContainer.appendChild(textContainer);

    let buttonContainer = document.createElement("div");
    let buttonElement = document.createElement("button");
    buttonElement.classList.add("btn", "btn-success");
    buttonElement.textContent = "Bookmark";
    buttonElement.id = buttonId;
    buttonElement.onclick = function() {
        displayUniqueId(titleId, imageId);
    };
    buttonContainer.appendChild(buttonElement);
    dealBottomContainer.appendChild(buttonContainer);

    gameContainer.appendChild(dealBottomContainer);

    let priceSectionContainer = document.createElement("div");
    priceSectionContainer.classList.add("d-flex", "flex-row");

    let priceContainer = document.createElement("div");
    priceContainer.classList.add("mr-auto");

    let originalpriceElement = document.createElement("h1");
    originalpriceElement.classList.add("paid-price");
    originalpriceElement.textContent = "₹" + discountPrice;

    let discountPriceElement = document.createElement("span");
    discountPriceElement.classList.add("actual-price");
    discountPriceElement.textContent = "₹" + originalprice;
    originalpriceElement.appendChild(discountPriceElement);

    priceContainer.appendChild(originalpriceElement);
    priceSectionContainer.appendChild(priceContainer);

    let buyButtonContainer = document.createElement("div");
    buyButtonContainer.classList.add("mr-2");
    let buyButtonElement = document.createElement("button");
    buyButtonElement.classList.add("btn", "btn-primary");
    buyButtonElement.textContent = "Buy Now";
    buyButtonContainer.appendChild(buyButtonElement);
    priceSectionContainer.appendChild(buyButtonContainer);

    gameContainer.appendChild(priceSectionContainer);

    mainRootEL.appendChild(gameContainer);
    saleSctionEl.appendChild(mainRootEL);
}

for (let eachElement of saleContent) {
    createAndAppendSale(eachElement);
}

function removeBookmarkedGame(uniqueId) {
    let bookmarkedList = getBookmarkedListFromLocalStorage();

    bookmarkedList = bookmarkedList.filter((game) => game.uniqueId !== uniqueId);

    localStorage.setItem("bookedList", JSON.stringify(bookmarkedList));

    let gameEl = document.getElementById(uniqueId);
    if (gameEl) {
        gameEl.remove();
    }

}

function createAndAppendBookmarkSection(imgUrl, title, uniqueId) {
    let mainBg = document.createElement("div");
    mainBg.classList.add("col-12", "col-md-6", "col-lg-4", "mt-2");
    mainBg.id = uniqueId;

    let whiteBg = document.createElement("div");
    whiteBg.classList.add("game-container");

    let img = document.createElement("img");
    img.src = imgUrl;
    img.classList.add("w-100");
    whiteBg.appendChild(img);

    let topContainer = document.createElement("div");
    topContainer.classList.add("d-flex", "flex-row", "p-2");

    let bookedTextContainer = document.createElement("div");
    bookedTextContainer.classList.add("text-container", "mr-auto");

    let bookedTitle = document.createElement("h1");
    bookedTitle.textContent = title;
    bookedTitle.classList.add("game-name");
    bookedTextContainer.appendChild(bookedTitle);

    topContainer.appendChild(bookedTextContainer);

    let btnContainer = document.createElement("div");

    let btnElement = document.createElement("button");
    btnElement.textContent = "Remove";
    btnElement.classList.add("btn", "btn-danger")

    btnElement.onclick = function() {
        removeBookmarkedGame(uniqueId);
    }

    btnContainer.appendChild(btnElement)

    topContainer.appendChild(btnContainer);

    whiteBg.appendChild(topContainer);

    mainBg.appendChild(whiteBg);

    bookmarkSectionEL.appendChild(mainBg);
}

function display() {
    let parsedBookmarkList = getBookmarkedListFromLocalStorage();
    bookmarkSectionEL.innerHTML = `
        <div class="col-12">
            <h1 class="deal-top-heading">Bookmarked Games</h1>
        </div>
        <div class="col-12 text-center">
            <button onclick="display()" class="btn btn-info mb-2">Display Bookmarked Games</button>
        </div>`;


    for (let eachBookmarked of parsedBookmarkList) {
        let {
            imgUrl,
            title,
            uniqueId
        } = eachBookmarked;
        createAndAppendBookmarkSection(imgUrl, title, uniqueId);
    }

}


function createAndAppendFreeGames(eachGame) {
    let {
        imgUrl,
        uniqueId,
        title
    } = eachGame
    let imageId = uniqueId + "image";
    let titleId = uniqueId + "title";
    let buttonId = uniqueId + "button";


    let mainBg = document.createElement("div");
    mainBg.classList.add("col-12", "col-md-6", "col-lg-4", "mt-2");

    let whiteBg = document.createElement("div");
    whiteBg.classList.add("game-container");

    let img = document.createElement("img");
    img.src = imgUrl;
    img.id = imageId;
    img.classList.add("w-100");
    whiteBg.appendChild(img);

    let topContainer = document.createElement("div");
    topContainer.classList.add("d-flex", "flex-row", "p-2");

    let bookedTextContainer = document.createElement("div");
    bookedTextContainer.classList.add("text-container", "mr-auto");

    let bookedTitle = document.createElement("h1");
    bookedTitle.textContent = title;
    bookedTitle.id = titleId;
    bookedTitle.classList.add("game-name");
    bookedTextContainer.appendChild(bookedTitle);

    topContainer.appendChild(bookedTextContainer);

    let btnContainer = document.createElement("div");

    let btnElement = document.createElement("button");
    btnElement.textContent = "Bookmark";
    btnElement.id = buttonId;
    btnElement.classList.add("btn", "btn-success")

    btnElement.onclick = function() {
        displayUniqueId(titleId, imageId);
    };

    btnContainer.appendChild(btnElement)

    topContainer.appendChild(btnContainer);

    whiteBg.appendChild(topContainer);

    let bottomContainer = document.createElement("div");
    bottomContainer.classList.add("d-flex", "flex-row");

    let bottomTextContainer = document.createElement("div");
    bottomTextContainer.classList.add("mr-auto");

    let freeElement = document.createElement("h1");
    freeElement.textContent = "Free"
    freeElement.classList.add("paid-price");
    bottomTextContainer.appendChild(freeElement);

    bottomContainer.appendChild(bottomTextContainer);

    let bottomInstallBtnContainer = document.createElement("div");
    bottomInstallBtnContainer.classList.add("mr-2");

    let installBtnEl = document.createElement("button");
    installBtnEl.textContent = "Install Now"
    installBtnEl.classList.add("btn", "btn-primary", "ml-auto");
    bottomInstallBtnContainer.appendChild(installBtnEl);

    bottomContainer.appendChild(bottomInstallBtnContainer);

    whiteBg.appendChild(bottomContainer);

    mainBg.appendChild(whiteBg);

    mostInstalledEl.appendChild(mainBg);

}


for (let eachGame of mostInstalledList) {
    createAndAppendFreeGames(eachGame)
}

function createAndAppendCategories(eachGame) {
    let {
        imgUrl,
        uniqueId,
        title
    } = eachGame
    let imageId = uniqueId + "image";
    let titleId = uniqueId + "title";
    let buttonId = uniqueId + "button";


    let mainBg = document.createElement("div");
    mainBg.classList.add("col-12", "col-md-6", "col-lg-4", "mt-2");

    let whiteBg = document.createElement("div");
    whiteBg.classList.add("game-container");

    let img = document.createElement("img");
    img.src = imgUrl;
    img.id = imageId;
    img.classList.add("w-100");
    whiteBg.appendChild(img);

    let topContainer = document.createElement("div");
    topContainer.classList.add("d-flex", "flex-row", "p-2");

    let bookedTextContainer = document.createElement("div");
    bookedTextContainer.classList.add("text-container", "mr-auto");

    let bookedTitle = document.createElement("h1");
    bookedTitle.textContent = title;
    bookedTitle.id = titleId;
    bookedTitle.classList.add("game-name");
    bookedTextContainer.appendChild(bookedTitle);

    topContainer.appendChild(bookedTextContainer);

    let btnContainer = document.createElement("div");

    let btnElement = document.createElement("button");
    btnElement.textContent = "Bookmark";
    btnElement.id = buttonId;
    btnElement.classList.add("btn", "btn-success")

    btnElement.onclick = function() {
        displayUniqueId(titleId, imageId);
    };

    btnContainer.appendChild(btnElement)

    topContainer.appendChild(btnContainer);

    whiteBg.appendChild(topContainer);

    let bottomContainer = document.createElement("div");
    bottomContainer.classList.add("d-flex", "flex-row");

    let bottomTextContainer = document.createElement("div");
    bottomTextContainer.classList.add("mr-auto");

    let freeElement = document.createElement("h1");
    freeElement.textContent = "Free"
    freeElement.classList.add("paid-price");
    bottomTextContainer.appendChild(freeElement);

    bottomContainer.appendChild(bottomTextContainer);

    let bottomInstallBtnContainer = document.createElement("div");
    bottomInstallBtnContainer.classList.add("mr-2");

    let installBtnEl = document.createElement("button");
    installBtnEl.textContent = "Install Now"
    installBtnEl.classList.add("btn", "btn-primary", "ml-auto");
    bottomInstallBtnContainer.appendChild(installBtnEl);

    bottomContainer.appendChild(bottomInstallBtnContainer);

    whiteBg.appendChild(bottomContainer);

    mainBg.appendChild(whiteBg);

    categoryGamesContainer.appendChild(mainBg);


}

if (selectCategoryEl.value === "Random") {
    for (let eachGame of randomGamesList) {
        createAndAppendCategories(eachGame)
    }
}

categoryForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let selectedValue = selectCategoryEl.value;
    let gameList = [];

    if (selectedValue === "Random") {
        gameList = randomGamesList;
    } else if (selectedValue === "Racing") {
        gameList = racingGamesList;
    } else if (selectedValue === "Action") {
        gameList = actionGamesList;
    }


    let categoryGamesContainer = document.getElementById("categoryGamesContainer");
    categoryGamesContainer.innerHTML = ""; // clear old games

    for (let game of gameList) {
        createAndAppendCategories(game);
    }
})
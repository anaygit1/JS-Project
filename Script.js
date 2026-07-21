const users = [
    {
        name: "amisha rathore",
        pic: "https://images.stockcake.com/public/4/1/9/419f6e20-96f4-4092-9232-405b067e10fa/sunset-yoga-session-stockcake.jpg",
        bio: "Silent chaos in a loud world | not for everyone"
    },
    {
        name: "amita mehta",
        pic: "https://images.stockcake.com/public/b/f/8/bf87eaa7-d08b-4cee-b1d9-fea573558176_large/sunset-yoga-pose-stockcake.jpg",
        bio: "main character energy | coffee > everything"
    },
    {
        name: "Isha Oberoi",
        pic: "https://picsum.photos/id/64/300/500",
        bio: "walking through dreams in doc martens | late night thinker"
    },
    {
        name: "Ojin Oklawa",
        pic: "https://picsum.photos/id/65/300/500",
        bio: "too glam to give a damn | filter free soul"
    }
];

function showUsers(arr) {

    const cardsContainer = document.querySelector(".cards");
    cardsContainer.innerHTML = "";

    arr.forEach(function (user) {

        const card = document.createElement("div");
        card.classList.add("card");

        const img = document.createElement("img");
        img.src = user.pic;
        img.classList.add("bg-img");

        const blurredLayer = document.createElement("div");
        blurredLayer.classList.add("blurred-layer");
        blurredLayer.style.backgroundImage = `url(${user.pic})`;

        const content = document.createElement("div");
        content.classList.add("content");

        const heading = document.createElement("h3");
        heading.textContent = user.name;

        const para = document.createElement("p");
        para.textContent = user.bio;

        content.appendChild(heading);
        content.appendChild(para);

        card.appendChild(img);
        card.appendChild(blurredLayer);
        card.appendChild(content);

        cardsContainer.appendChild(card);
    });
}

// Show all users initially
showUsers(users);

// Search functionality
const inp = document.querySelector(".inp");

inp.addEventListener("input", function () {

    const searchText = inp.value.toLowerCase().trim();

    const newUsers = users.filter((user) => {
        return user.name.toLowerCase().startsWith(searchText);
    });

    if (newUsers.length > 0) {
        showUsers(newUsers);
    } else {
        document.querySelector(".cards").innerHTML = `
            <h2 class="no-user">No User Found 😔</h2>
        `;
    }
});
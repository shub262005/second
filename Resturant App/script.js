// burger img  : https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fHww

const menuData = [
  {
    id: 1,
    title: "Fluffy Pancakes",
    category: "breakfast",
    price: "$6.99",
    desc: "Three buttermilk pancakes topped with butter and maple syrup.",
    image:
      "https://plus.unsplash.com/premium_photo-1663854478296-dd00b6257021?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UGFuY2FrZXN8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 2,
    title: "Classic Burger",
    category: "lunch",
    price: "$10.99",
    desc: "Juicy beef patty with lettuce, tomato, and cheese.",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fHww",
  },
  {
    id: 3,
    title: "Margherita Pizza",
    category: "dinner",
    price: "$14.99",
    desc: "Fresh mozzarella, tomatoes, and basil on a crispy crust.",
    image:
      "https://images.unsplash.com/photo-1598023696416-0193a0bcd302?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFyZ2hlcml0YSUyMHBpenphfGVufDB8fDB8fHww",
  },
  {
    id: 4,
    title: "Avocado Toast",
    category: "breakfast",
    price: "$8.50",
    desc: "Smashed avocado on sourdough with a poached egg.",
    image:
      "https://images.unsplash.com/photo-1603046891726-36bfd957e0bf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXZhY2FkbyUyMHRvYXN0fGVufDB8fDB8fHww",
  },
  {
    id: 5,
    title: "Caesar Salad",
    category: "lunch",
    price: "$9.99",
    desc: "Crisp romaine, parmesan, croutons, and Caesar dressing.",
    image:
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q2Flc2FyJTIwU2FsYWR8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 6,
    title: "Grilled Steak",
    category: "dinner",
    price: "$22.99",
    desc: "Premium ribeye served with mashed potatoes and asparagus.",
    image:
      "https://plus.unsplash.com/premium_photo-1726826532692-120208647946?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8R3JpbGxlZCUyMFN0ZWFrfGVufDB8fDB8fHww",
  },
];
const menuContainer = document.getElementById("menu-container");
const categoryField = document.getElementById("category");
function displayMenuItems(data) {
  if (data.length === 0) {
    menuContainer.innerHTML = "<p>no items found</p>";
    return;
  }
  const displayData = data
    .map((d) => {
      return `<div class="menu-card">
                <div class="img-div">
                    <img class="item-image"
                        src="${d.image}">
                </div>
                <div class="menu-desc">
                    <h3 class="title">${d.title}</h3> <span>${d.category} </span> <span>${d.price}</span>
                    <p>${d.desc}</p>
                </div>
            </div>`;
    })
    .join("");
  menuContainer.innerHTML = displayData;
}
const filterBtns = document.querySelectorAll(".filter-btns");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    filterBtns.forEach((btn) => btn.classList.remove("active"));
    e.target.classList.add("active");
    categoryField.textContent = e.target.value;
    if (e.target.id === "all") {
      displayMenuItems(menuData);
      return;
    }
    const filterMenu = menuData.filter((value) => {
      return value.category === e.target.id;
    });
    displayMenuItems(filterMenu);
  });
});

window.addEventListener("DOMContentLoaded", () => {
  displayMenuItems(menuData);
});

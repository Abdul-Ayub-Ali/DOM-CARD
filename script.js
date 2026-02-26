const food = [
  {
    id: "ZOM-001",
    restaurant: "Empire Biryani Center",
    food_item: "Hyderabadi Chicken Biryani",
    food_type: "Non-Veg",
    origin: "Hyderabad, India",
    price: 380,
    availability: "In Stock",
    will_deliver_within: "35 mins",
    image: "https://foodish-api.com/images/biryani/biryani10.jpg",
    ingredients: ["Basmati Rice", "Chicken", "Saffron", "Fried Onions", "Mint"]
  },
  {
    id: "ZOM-002",
    restaurant: "The Burger Club",
    food_item: "Classic Cheese Burger",
    food_type: "Non-Veg",
    origin: "USA",
    price: 249,
    availability: "In Stock",
    will_deliver_within: "25 mins",
    image: "https://foodish-api.com/images/burger/burger28.jpg",
    ingredients: ["Brioche Bun", "Beef Patty", "Cheddar", "Pickles"]
  },
  {
    id: "ZOM-003",
    restaurant: "Pizza Hut",
    food_item: "Garden Fresh Veggie Pizza",
    food_type: "Veg",
    origin: "Italy",
    price: 499,
    availability: "In Stock",
    will_deliver_within: "30 mins",
    image: "https://foodish-api.com/images/pizza/pizza15.jpg",
    ingredients: ["Mozzarella", "Bell Peppers", "Olives", "Corn"]
  },
  {
    id: "ZOM-004",
    restaurant: "Dosa Plaza",
    food_item: "Masala Dosa",
    food_type: "Veg",
    origin: "South India",
    price: 180,
    availability: "In Stock",
    will_deliver_within: "20 mins",
    image: "https://foodish-api.com/images/dosa/dosa10.jpg",
    ingredients: ["Rice Batter", "Potato Masala", "Ghee", "Curry Leaves"]
  },
  {
    id: "ZOM-005",
    restaurant: "Pasta La Vista",
    food_item: "Creamy Alfredo Pasta",
    food_type: "Veg",
    origin: "Italy",
    price: 320,
    availability: "Out of Stock",
    will_deliver_within: "40 mins",
    image: "https://foodish-api.com/images/pasta/pasta3.jpg",
    ingredients: ["Penne", "White Sauce", "Parmesan", "Garlic", "Parsley"]
  },
  {
    id: "ZOM-006",
    restaurant: "Rice Bowl",
    food_item: "Egg Fried Rice",
    food_type: "Non-Veg",
    origin: "China",
    price: 210,
    availability: "In Stock",
    will_deliver_within: "25 mins",
    image: "https://foodish-api.com/images/rice/rice12.jpg",
    ingredients: ["Jasmine Rice", "Scrambled Eggs", "Spring Onion", "Soy Sauce"]
  },
  {
    id: "ZOM-007",
    restaurant: "Samosa Party",
    food_item: "Punjabi Samosa (2pcs)",
    food_type: "Veg",
    origin: "India",
    price: 60,
    availability: "In Stock",
    will_deliver_within: "15 mins",
    image: "https://foodish-api.com/images/samosa/samosa7.jpg",
    ingredients: ["Maida Shell", "Spiced Potatoes", "Green Peas", "Coriander"]
  },
  {
    id: "ZOM-008",
    restaurant: "The Grill House",
    food_item: "Spicy Chicken Burger",
    food_type: "Non-Veg",
    origin: "Global",
    price: 275,
    availability: "In Stock",
    will_deliver_within: "28 mins",
    image: "https://foodish-api.com/images/burger/burger15.jpg",
    ingredients: ["Sesame Bun", "Spicy Fried Chicken", "Lettuce", "Mayo"]
  },
  {
    id: "ZOM-009",
    restaurant: "Royal Biryani",
    food_item: "Mutton Dum Biryani",
    food_type: "Non-Veg",
    origin: "Lucknow, India",
    price: 550,
    availability: "In Stock",
    will_deliver_within: "45 mins",
    image: "https://foodish-api.com/images/biryani/biryani25.jpg",
    ingredients: ["Long Grain Rice", "Tender Mutton", "Kewra Water", "Spices"]
  },
  {
    id: "ZOM-010",
    restaurant: "Cheese Burst",
    food_item: "Pepperoni Feast Pizza",
    food_type: "Non-Veg",
    origin: "USA",
    price: 650,
    availability: "In Stock",
    will_deliver_within: "35 mins",
    image: "https://foodish-api.com/images/pizza/pizza22.jpg",
    ingredients: ["Pepperoni", "Extra Cheese", "Tomato Sauce", "Basil"]
  }
];

const container = document.querySelector(".container");

food.forEach(function(elem) {
  const card = document.createElement("article");
  card.classList.add("food-card");

  card.innerHTML = `
    <div class="food-image">
      <img src="${elem.image}" alt="${elem.food_item}" loading="lazy" />
      <span class="badge">${elem.availability}</span>
    </div>

    <div class="food-content">
      <h2 class="food-title">${elem.food_item}</h2>
      <p class="restaurant-name">${elem.restaurant}</p>

      <div class="food-meta">
        <p><strong>Origin:</strong> ${elem.origin}</p>
        <p><strong>Type:</strong> ${elem.food_type}</p>
        <p><strong>Delivery:</strong> ${elem.will_deliver_within}</p>
        <p class="price">₹${elem.price}</p>
      </div>

      <p class="ingredients">
        <strong>Ingredients:</strong> ${elem.ingredients.join(", ")}
      </p>

      <button class="order-btn">Order Now</button>
    </div>
  `;

  container.appendChild(card);
});
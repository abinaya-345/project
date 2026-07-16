// data.js — FreshBite seed data (restaurants, dishes, offers, testimonials)
// All arrays are the single source of truth; UI is rendered from them.

export const RESTAURANTS = [
  {
    id: 'r1',
    name: 'Spice Garden',
    image: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=600',
    cuisine: 'Indian',
    rating: 4.6,
    deliveryTime: '25-35 min',
    priceForTwo: 350,
    category: 'indian',
    featured: true,
  },
  {
    id: 'r2',
    name: 'Pizza Palace',
    image: 'https://images.pexels.com/photos/845811/pexels-photo-845811.jpeg?auto=compress&cs=tinysrgb&w=600',
    cuisine: 'Italian',
    rating: 4.7,
    deliveryTime: '30-40 min',
    priceForTwo: 500,
    category: 'italian',
    featured: true,
  },
  {
    id: 'r3',
    name: 'Dragon Wok',
    image: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600',
    cuisine: 'Chinese',
    rating: 4.4,
    deliveryTime: '20-30 min',
    priceForTwo: 400,
    category: 'chinese',
    featured: true,
  },
  {
    id: 'r4',
    name: 'Burger Barn',
    image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=600',
    cuisine: 'American',
    rating: 4.5,
    deliveryTime: '15-25 min',
    priceForTwo: 300,
    category: 'american',
    featured: true,
  },
  {
    id: 'r5',
    name: 'Sushi Zen',
    image: 'https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=600',
    cuisine: 'Japanese',
    rating: 4.8,
    deliveryTime: '35-45 min',
    priceForTwo: 700,
    category: 'japanese',
    featured: false,
  },
  {
    id: 'r6',
    name: 'Taco Fiesta',
    image: 'https://images.pexels.com/photos/2092507/pexels-photo-2092507.jpeg?auto=compress&cs=tinysrgb&w=600',
    cuisine: 'Mexican',
    rating: 4.3,
    deliveryTime: '20-30 min',
    priceForTwo: 350,
    category: 'mexican',
    featured: false,
  },
];

export const CATEGORIES = [
  { id: 'indian', label: 'Indian', icon: '🍛' },
  { id: 'italian', label: 'Italian', icon: '🍕' },
  { id: 'chinese', label: 'Chinese', icon: '🥡' },
  { id: 'american', label: 'American', icon: '🍔' },
  { id: 'japanese', label: 'Japanese', icon: '🍣' },
  { id: 'mexican', label: 'Mexican', icon: '🌮' },
  { id: 'desserts', label: 'Desserts', icon: '🍰' },
  { id: 'drinks', label: 'Drinks', icon: '🥤' },
];

export const PRODUCTS = [
  // Indian
  { id: 'p1', name: 'Butter Chicken', price: 320, category: 'indian', rating: 4.7, veg: false, restaurant: 'Spice Garden', image: 'https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Tandoori chicken simmered in a rich tomato-butter gravy with aromatic spices.', ingredients: ['Chicken', 'Tomato', 'Butter', 'Cream', 'Garam masala'], calories: 540 },
  { id: 'p2', name: 'Paneer Tikka Masala', price: 280, category: 'indian', rating: 4.6, veg: true, restaurant: 'Spice Garden', image: 'https://images.pexels.com/photos/5409010/pexels-photo-5409010.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Grilled paneer cubes in a creamy onion-tomato gravy with kasuri methi.', ingredients: ['Paneer', 'Onion', 'Tomato', 'Capsicum', 'Spices'], calories: 480 },
  { id: 'p3', name: 'Veg Biryani', price: 240, category: 'indian', rating: 4.5, veg: true, restaurant: 'Spice Garden', image: 'https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Fragrant basmati rice layered with spiced vegetables and saffron.', ingredients: ['Basmati rice', 'Mixed vegetables', 'Saffron', 'Biryani masala'], calories: 520 },
  { id: 'p4', name: 'Chicken Biryani', price: 300, category: 'indian', rating: 4.8, veg: false, restaurant: 'Spice Garden', image: 'https://images.pexels.com/photos/7379125/pexels-photo-7379125.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Dum-cooked basmati rice with marinated chicken and traditional spices.', ingredients: ['Chicken', 'Basmati rice', 'Yogurt', 'Biryani masala'], calories: 620 },
  // Italian
  { id: 'p5', name: 'Margherita Pizza', price: 350, category: 'italian', rating: 4.6, veg: true, restaurant: 'Pizza Palace', image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Classic pizza with mozzarella, fresh basil, and San Marzano tomato sauce.', ingredients: ['Pizza dough', 'Mozzarella', 'Basil', 'Tomato sauce'], calories: 680 },
  { id: 'p6', name: 'Pepperoni Pizza', price: 420, category: 'italian', rating: 4.7, veg: false, restaurant: 'Pizza Palace', image: 'https://images.pexels.com/photos/803966/pexels-photo-803966.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Loaded with pepperoni slices and double cheese on a hand-tossed crust.', ingredients: ['Pizza dough', 'Pepperoni', 'Mozzarella', 'Tomato sauce'], calories: 760 },
  { id: 'p7', name: 'Pasta Alfredo', price: 290, category: 'italian', rating: 4.5, veg: true, restaurant: 'Pizza Palace', image: 'https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Penne pasta tossed in a creamy parmesan garlic white sauce.', ingredients: ['Penne', 'Cream', 'Parmesan', 'Garlic', 'Butter'], calories: 590 },
  { id: 'p8', name: 'Garlic Bread', price: 150, category: 'italian', rating: 4.4, veg: true, restaurant: 'Pizza Palace', image: 'https://images.pexels.com/photos/5409022/pexels-photo-5409022.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Toasted bread topped with garlic butter and herbs, served with dip.', ingredients: ['Bread', 'Garlic', 'Butter', 'Herbs'], calories: 320 },
  // Chinese
  { id: 'p9', name: 'Veg Hakka Noodles', price: 220, category: 'chinese', rating: 4.4, veg: true, restaurant: 'Dragon Wok', image: 'https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Stir-fried noodles with crunchy vegetables and soy sauce.', ingredients: ['Noodles', 'Cabbage', 'Carrot', 'Soy sauce'], calories: 410 },
  { id: 'p10', name: 'Chicken Manchurian', price: 260, category: 'chinese', rating: 4.6, veg: false, restaurant: 'Dragon Wok', image: 'https://images.pexels.com/photos/2347322/pexels-photo-2347322.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Crispy chicken in a tangy soy-garlic Manchurian sauce.', ingredients: ['Chicken', 'Soy sauce', 'Garlic', 'Cornflour'], calories: 520 },
  { id: 'p11', name: 'Veg Spring Rolls', price: 180, category: 'chinese', rating: 4.3, veg: true, restaurant: 'Dragon Wok', image: 'https://images.pexels.com/photos/3219483/pexels-photo-3219483.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Crispy rolls stuffed with shredded vegetables and noodles.', ingredients: ['Spring roll sheet', 'Cabbage', 'Carrot', 'Noodles'], calories: 280 },
  { id: 'p12', name: 'Schezwan Fried Rice', price: 200, category: 'chinese', rating: 4.5, veg: true, restaurant: 'Dragon Wok', image: 'https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Spicy fried rice with schezwan sauce and mixed vegetables.', ingredients: ['Rice', 'Schezwan sauce', 'Capsicum', 'Onion'], calories: 450 },
  // American
  { id: 'p13', name: 'Classic Cheeseburger', price: 250, category: 'american', rating: 4.6, veg: false, restaurant: 'Burger Barn', image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Juicy beef patty with cheddar, lettuce, and tomato in a brioche bun.', ingredients: ['Beef patty', 'Cheddar', 'Lettuce', 'Bun'], calories: 650 },
  { id: 'p14', name: 'Veg Burger', price: 190, category: 'american', rating: 4.3, veg: true, restaurant: 'Burger Barn', image: 'https://images.pexels.com/photos/1556909/pexels-photo-1556909.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Crispy veg patty with cheese, onion, and smoky mayo.', ingredients: ['Veg patty', 'Cheese', 'Onion', 'Mayo'], calories: 480 },
  { id: 'p15', name: 'French Fries', price: 120, category: 'american', rating: 4.5, veg: true, restaurant: 'Burger Barn', image: 'https://images.pexels.com/photos/115740/pexels-photo-115740.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Golden crispy fries seasoned with sea salt and herbs.', ingredients: ['Potato', 'Salt', 'Herbs'], calories: 340 },
  { id: 'p16', name: 'Chicken Wings', price: 280, category: 'american', rating: 4.7, veg: false, restaurant: 'Burger Barn', image: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-wings-and-vegetables-60616.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Spicy buffalo wings tossed in a smoky barbecue glaze.', ingredients: ['Chicken wings', 'BBQ sauce', 'Spices'], calories: 560 },
  // Japanese
  { id: 'p17', name: 'Salmon Sushi', price: 450, category: 'japanese', rating: 4.8, veg: false, restaurant: 'Sushi Zen', image: 'https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Fresh salmon over vinegared rice with wasabi and pickled ginger.', ingredients: ['Salmon', 'Sushi rice', 'Nori', 'Wasabi'], calories: 320 },
  { id: 'p18', name: 'Veg Sushi Platter', price: 380, category: 'japanese', rating: 4.6, veg: true, restaurant: 'Sushi Zen', image: 'https://images.pexels.com/photos/286283/pexels-photo-286283.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Assorted vegetable sushi rolls with soy dipping sauce.', ingredients: ['Sushi rice', 'Cucumber', 'Avocado', 'Nori'], calories: 280 },
  // Mexican
  { id: 'p19', name: 'Chicken Tacos', price: 230, category: 'mexican', rating: 4.5, veg: false, restaurant: 'Taco Fiesta', image: 'https://images.pexels.com/photos/2092507/pexels-photo-2092507.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Soft tortillas filled with grilled chicken, salsa, and sour cream.', ingredients: ['Tortilla', 'Chicken', 'Salsa', 'Sour cream'], calories: 420 },
  { id: 'p20', name: 'Veg Quesadilla', price: 210, category: 'mexican', rating: 4.4, veg: true, restaurant: 'Taco Fiesta', image: 'https://images.pexels.com/photos/5848479/pexels-photo-5848479.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Grilled tortilla stuffed with cheese, beans, and peppers.', ingredients: ['Tortilla', 'Cheese', 'Beans', 'Peppers'], calories: 480 },
  // Desserts
  { id: 'p21', name: 'Chocolate Lava Cake', price: 160, category: 'desserts', rating: 4.9, veg: true, restaurant: 'Spice Garden', image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Warm chocolate cake with a molten center, served with ice cream.', ingredients: ['Dark chocolate', 'Flour', 'Eggs', 'Sugar'], calories: 410 },
  { id: 'p22', name: 'Cheesecake', price: 180, category: 'desserts', rating: 4.7, veg: true, restaurant: 'Pizza Palace', image: 'https://images.pexels.com/photos/4040692/pexels-photo-4040692.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Creamy New York cheesecake on a buttery biscuit base.', ingredients: ['Cream cheese', 'Biscuit', 'Butter', 'Vanilla'], calories: 350 },
  // Drinks
  { id: 'p23', name: 'Fresh Lime Soda', price: 80, category: 'drinks', rating: 4.3, veg: true, restaurant: 'Spice Garden', image: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Refreshing lime soda with mint and a hint of salt.', ingredients: ['Lime', 'Soda', 'Mint', 'Salt'], calories: 90 },
  { id: 'p24', name: 'Mango Smoothie', price: 140, category: 'drinks', rating: 4.6, veg: true, restaurant: 'Burger Barn', image: 'https://images.pexels.com/photos/519/210134/pexels-photo-210134.jpeg?auto=compress&cs=tinysrgb&w=600', description: 'Thick mango smoothie blended with yogurt and honey.', ingredients: ['Mango', 'Yogurt', 'Honey'], calories: 220 },
];

export const OFFERS = [
  { id: 'o1', title: '50% OFF', subtitle: 'Up to ₹100 on first order', code: 'FRESH50', color: '#FF6B35' },
  { id: 'o2', title: 'FREE DELIVERY', subtitle: 'On orders above ₹399', code: 'FREEDEL', color: '#2D1B12' },
  { id: 'o3', title: '₹125 OFF', subtitle: 'Use code WELCOME125', code: 'WELCOME125', color: '#FF6B35' },
];

export const TESTIMONIALS = [
  { id: 't1', name: 'Aarav Sharma', text: 'FreshBite delivers hot food in under 30 minutes. The variety of restaurants is amazing!', rating: 5, avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100' },
  { id: 't2', name: 'Priya Patel', text: 'I love the menu filters — finding veg dishes is so easy. Checkout was smooth and quick.', rating: 5, avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100' },
  { id: 't3', name: 'Rohan Mehta', text: 'The wishlist and reorder from previous orders feature is a game changer for me.', rating: 4, avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100' },
  { id: 't4', name: 'Ananya Iyer', text: 'Dark mode looks stunning and the app feels super fast on my phone. Great experience!', rating: 5, avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100' },
];

export const TEAM = [
  { id: 'm1', name: 'Karan Verma', role: 'Founder & CEO', image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'm2', name: 'Sneha Reddy', role: 'Head of Operations', image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'm3', name: 'Vikram Singh', role: 'Lead Chef Partner', image: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'm4', name: 'Meera Joshi', role: 'Customer Experience', image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=400' },
];

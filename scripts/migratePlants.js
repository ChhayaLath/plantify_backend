const mongoose = require('mongoose');
const Plant = require('../models/Plant');
const dotenv = require('dotenv');

dotenv.config();

// Complete plants data from JSON file
const plantsData = [
  {
    name: "Birdnest Japanese",
    category: "Air Purifying",
    price: 29.0,
    image: "https://i.pinimg.com/736x/cc/71/d3/cc71d3d0a73fc9873a04a4e6a0afef0c.jpg",
    description: "Beautiful air purifying plant perfect for indoor spaces",
    stock: 15
  },
  {
    name: "Hoya Obovata",
    category: "Indoor",
    price: 34.0,
    image: "https://greenboog.com/wp-content/uploads/2022/07/Hoya-Obovata-green-1000x1000.jpeg",
    description: "Stunning indoor plant with unique foliage",
    stock: 12
  },
  {
    name: "Fiddle Leaf Fig",
    category: "Indoor",
    price: 19.0,
    image: "https://img.freepik.com/premium-photo/fiddle-leaf-fig-plant-pot_762785-129653.jpg",
    description: "Popular indoor tree with large violin-shaped leaves",
    stock: 20
  },
  {
    name: "Snake Plant",
    category: "Low Light",
    price: 35.0,
    image: "https://www.thespruce.com/thmb/JToiCM2g8ssRFBOyIvvB_G5pMDY=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/snake-plant-care-overview-1902772-04-d3990a1d0e1d4202a824e929abb12fc1-349b52d646f04f31962707a703b94298.jpeg",
    description: "Hardy plant that thrives in low light conditions",
    stock: 25
  },
  {
    name: "Monstera Deliciosa",
    category: "Tropical",
    price: 79.0,
    image: "https://th.bing.com/th/id/OIP.WGkP8evFzNBzHwZjndFzywHaFk?rs=1&pid=ImgDetMain",
    description: "Iconic tropical plant with large fenestrated leaves",
    stock: 8
  },
  {
    name: "Peace Lily",
    category: "Flowering",
    price: 22.0,
    image: "https://th.bing.com/th/id/OIP.TB99NIg00XRq2U5PWVf52AHaHa?rs=1&pid=ImgDetMain",
    description: "Beautiful flowering plant with white blooms",
    stock: 18
  },
  {
    name: "Aloe Vera",
    category: "Medicinal",
    price: 12.49,
    image: "https://www.ikea.com/fr/fr/images/products/aloe-vera-plante-en-pot-aloe__0653978_pe708207_s5.jpg",
    description: "Medicinal plant with healing properties",
    stock: 10
  },
  {
    name: "Spider Plant",
    category: "Air Purifying",
    price: 10.99,
    image: "https://th.bing.com/th/id/OIP.rl6rYiF_BLCp0GHKFwQj3wHaHa?rs=1&pid=ImgDetMain",
    description: "Excellent air purifying plant",
    stock: 15
  },
  {
    name: "Areca Palm",
    category: "Indoor",
    price: 22.5,
    image: "https://th.bing.com/th/id/OIP.Yp27TNu7xKr3ChEMHBygNAHaHa?rs=1&pid=ImgDetMain",
    description: "Elegant indoor palm tree",
    stock: 12
  },
  {
    name: "Basil",
    category: "Herbs",
    price: 8.99,
    image: "https://thumbs.dreamstime.com/b/basil-plant-white-pot-photo-over-background-114703035.jpg",
    description: "Fresh herb perfect for cooking",
    stock: 20
  },
  {
    name: "Rubber Plant",
    category: "Indoor",
    price: 28.75,
    image: "https://th.bing.com/th/id/OIP.AihgxW3OHhcZEf29vJ-WjgHaHa?rs=1&pid=ImgDetMain",
    description: "Popular indoor plant with glossy leaves",
    stock: 14
  },
  {
    name: "Lavender",
    category: "Herbs",
    price: 14.99,
    image: "https://th.bing.com/th/id/OIP.F84WhPi-HHqNhkf_-GentAHaLH?rs=1&pid=ImgDetMain",
    description: "Fragrant herb with purple flowers",
    stock: 16
  },
  {
    name: "Pothos",
    category: "Air Purifying",
    price: 11.49,
    image: "https://th.bing.com/th/id/OIP.9mYIVkeq-uqTVeAAHyp_lAHaHa?rs=1&pid=ImgDetMain",
    description: "Easy-to-grow trailing plant",
    stock: 25
  },
  {
    name: "Calathea",
    category: "Decorative",
    price: 19.99,
    image: "https://th.bing.com/th/id/OIP.8lbzt4NehywVtPkTrng4YQHaHa?rs=1&pid=ImgDetMain",
    description: "Beautiful decorative plant with patterned leaves",
    stock: 11
  },
  {
    name: "Jade Plant",
    category: "Succulent",
    price: 13.49,
    image: "https://pots-plants.com/wp-content/uploads/2022/08/1656147763-61YhuxBYWL._SL1024_.jpg",
    description: "Popular succulent with thick leaves",
    stock: 13
  },
  {
    name: "ZZ Plant",
    category: "Air Purifying",
    price: 13.25,
    image: "https://th.bing.com/th/id/OIP.pr4XIhHoNQV9lC-SnrmjfQHaHa?rs=1&pid=ImgDetMain",
    description: "Low-maintenance air purifying plant",
    stock: 17
  },
  {
    name: "Money Plant",
    category: "Indoor",
    price: 13.25,
    image: "https://plantaleaf.com/wp-content/uploads/2022/08/Money-Plant-Golden-Epipremnum-Aureum-1-min.jpg",
    description: "Popular indoor plant believed to bring good luck",
    stock: 19
  },
  {
    name: "Boston Fern",
    category: "Air Purifying",
    price: 17.49,
    image: "https://th.bing.com/th/id/OIP.VRYp8kl8sDJrMax7AQVvQwHaHa?rs=1&pid=ImgDetMain",
    description: "Classic air purifying fern",
    stock: 14
  }
];

async function migratePlants() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log("Connected to MongoDB");
    
    // Clear existing plants
    await Plant.deleteMany({});
    console.log("Cleared existing plants");
    
    // Insert new plants
    const result = await Plant.insertMany(plantsData);
    console.log(`Successfully migrated ${result.length} plants`);
    
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
    
  } catch (error) {
    console.error("Error migrating plants:", error);
    process.exit(1);
  }
}

// Run migration
migratePlants();

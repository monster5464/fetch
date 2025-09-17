const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());

// Your food data
const foods = [
    {
        id: 1,
        imgae: "https://i.pinimg.com/1200x/5f/66/39/5f66391ae599dfeb0b9338bef8e81897.jpg",
        title: "Surf and turf with Creamy",
        dis: "Good food",
        price: 10.50
    },
    {
        id: 2,
        imgae: "https://i.pinimg.com/736x/4f/ed/02/4fed0299e175444c40909b6dba886dd9.jpg",
        title: "Salmon with Creamy",
        dis: "Good food",
        price: 15.50
    },
    {
        id: 3,
        imgae: "https://i.pinimg.com/736x/68/7e/53/687e53b190b9217a76a8a345bc178c11.jpg",
        title: "Pan Seared Filet with Red Wine",
        dis: "Good food",
        price: 12.50
    },
    {
        id: 4,
        imgae: "https://i.pinimg.com/1200x/42/0a/84/420a84ffce30411bdb87f697b6a48727.jpg",
        title: "Steak",
        dis: "Healthy food",
        price: 15.50
    },
    {
        id: 5,
        imgae: "https://i.pinimg.com/1200x/10/4c/fd/104cfda2978ae80c47635bb3aa1fb256.jpg",
        title: "Burito",
        dis: "Healthy food",
        price: 7.50
    },
    {
        id: 6,
        imgae: "https://i.pinimg.com/736x/ee/21/40/ee2140e2e390990cff0a48a49dd9ecb5.jpg",
        title: "Sandwich with ham",
        dis: "Healthy food",
        price: 4.50
    },
    {
        id: 7,
        imgae: "https://i.pinimg.com/1200x/ba/7b/0a/ba7b0a432c23d2c4614b239a6d2ebaec.jpg",
        title: "Sandwich with egg",
        dis: "Healthy food",
        price: 5.50
    },
    {
        id: 8,
        imgae: "https://i.pinimg.com/736x/35/1d/3b/351d3b0364de870d013d2948db403c6f.jpg",
        title: "Rice with BBQ",
        dis: "Healthy food",
        price: 8.50
    },
    {
        id: 9,
        imgae: "https://i.pinimg.com/1200x/6c/d2/1f/6cd21ffd03c11d105d1b0338f1fbc7f2.jpg",
        title: "Spagati with Chicken",
        dis: "Healthy food",
        price: 9.99
    },
    {
        id: 10,
        imgae: "https://i.pinimg.com/736x/95/c4/6a/95c46aec84d95b781e1c92d8ca0aaca9.jpg",
        title: "Teramisu",
        dis: "Good food",
        price: 4.99
    }
];

// API route
app.get('/foods', (req, res) => {
    res.json(foods);
});

// Start server
app.listen(PORT, () => {
    console.log(` API running at http://localhost:${PORT}/foods`);
});

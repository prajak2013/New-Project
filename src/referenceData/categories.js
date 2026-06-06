import DairyImg from "../assets/Dairy.jpg";
import BakeryImg from "../assets/Bakery.jpg";
import FruitsImg from "../assets/Fruits.jpg";
import VegImg from "../assets/Vegetables.jpg";

export const categories = [
    {
        id: "vegetables",
        name: "Vegetables",
        image: VegImg,
        subcategories: ["Regular", "Organic", "Freshly Cut"],
    },

    {
        id: "fruits",
        name: "Fruits",
        image: FruitsImg,
        subcategories: ["Regular", "Organic", "Freshly Cut"],
    },
    {
        id: "dairy",
        name: "Dairy",
        subcategories: ["Milk", "Paneer", "Egg", "Butter"],
        image: DairyImg
    },

    {
        id: "bakery",
        name: "Bakery",
        image: BakeryImg,
        subcategories: ["Cakes", "Cookies", "Bread"],
    },
    {
        id: "grocery",
        name: "Grocery",
        image: BakeryImg,
        subcategories: ["Rice", "Dal", "Flour"],
    },
    {
        id: "health",
        name: "Health & Wellness",
        image: BakeryImg,
        subcategories: ["Protein", "Vitamin", "Herbal Tea"],
    },
];
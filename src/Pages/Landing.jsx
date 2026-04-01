import "./Landing.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const categories = [
  "Electronics",
  "Fashion",
  "Home & Living",
  "Accessories",
  "Beauty Care"
];

const allProducts = {

  Electronics: [
    { id: 1, name: "iPhone 14 Pro", price: 125000, image: "https://i.pinimg.com/736x/26/be/56/26be56634ad9773c9d8f6315cac2cba7.jpg" },
    { id: 2, name: "Samsung Galaxy S23", price: 140000, image: "https://i.pinimg.com/1200x/40/81/4a/40814a07237fa2cf5f27cc0fbad39fd8.jpg" },
    { id: 3, name: "MacBook Air M2", price: 150000, image: "https://i.pinimg.com/736x/57/43/90/5743908d5a3145401d5ee38028fd2e0e.jpg" },
    { id: 4, name: "Sony Headphones", price: 50000, image: "https://i.pinimg.com/736x/c9/d3/d9/c9d3d9497ff6778e67c4538fd1067837.jpg" },
    { id: 5, name: "Smart Watch", price: 10000, image: "https://i.pinimg.com/1200x/af/c2/8f/afc28f03918fc4c81b5bba2e4e06fa43.jpg" },
    { id: 6, name: "Bluetooth Speaker", price: 5000, image: "https://i.pinimg.com/1200x/4e/11/39/4e1139bb4eb68fdb8cb51a22c7730896.jpg" },
    { id: 7, name: "Gaming Laptop", price: 75000, image: "https://i.pinimg.com/736x/2e/16/35/2e1635412d0a64e8f3f2208e79df1b81.jpg" },
    { id: 8, name: "Tablet", price: 29999, image: "https://i.pinimg.com/736x/5f/ba/15/5fba156c225926fadfbb1e87923ca26c.jpg" },
    { id: 9, name: "Camera DSLR", price: 54999, image: "https://i.pinimg.com/736x/1b/97/8d/1b978dbaab62a500d6915617c0cc43bb.jpg/" },
    { id: 10, name: "Wireless Earbuds", price: 1500, image: "https://i.pinimg.com/1200x/8e/71/08/8e7108949e77fe950ee5f5637b80e303.jpg" },
    { id: 11, name: "Monitor 4K", price: 24999, image: "https://i.pinimg.com/736x/4f/a9/2f/4fa92f82b2a402a5f1cf4de93e569654.jpg" },
    { id: 12, name: "Keyboard RGB", price: 2999, image: "https://i.pinimg.com/1200x/4e/7d/44/4e7d440d4f61f5d005ab51973ec0c9e7.jpg/" },
    { id: 13, name: "Gaming Mouse", price: 1999, image: "https://i.pinimg.com/736x/25/b1/87/25b187f63561a8bd934d46a872675295.jpg" },
    { id: 14, name: "Router WiFi 6", price: 4999, image: "https://i.pinimg.com/736x/5b/a9/91/5ba991923362321fd322030400c9c047.jpg" },
    { id: 15, name: "External HDD", price: 5999, image: "https://i.pinimg.com/736x/6d/23/e0/6d23e0624f57ccb993d15a08fefb8171.jpg" },
    { id: 16, name: "Power Bank", price: 1999, image: "https://i.pinimg.com/1200x/e4/cc/80/e4cc8054017473fa571d2933cf99191d.jpg" },
    { id: 17, name: "Drone Camera", price: 45999, image: "https://i.pinimg.com/1200x/34/45/a2/3445a2411ecce93b8fd1c1f7ca7ff175.jpg" },
    { id: 18, name: "VR Headset", price: 34999, image: "https://i.pinimg.com/736x/28/38/65/283865b12b4e0f89c0cfdf30889ce01e.jpg" },
    { id: 19, name: "Projector", price: 22999, image: "https://i.pinimg.com/736x/1c/7a/7d/1c7a7d1d98a5927d86e6c49a0b993d8f.jpg" },
    { id: 20, name: "Smart TV", price: 55999, image: "https://i.pinimg.com/736x/51/3e/24/513e24545f84021d649df8208d172f53.jpg" }
  ],

  Fashion: [
  { id: 1, name: "Men Casual T-Shirt", price: 999, image: "https://i.pinimg.com/1200x/58/d0/10/58d0106002d3180e2a66bc049ef829eb.jpg" },
  { id: 2, name: "Women Party Dress", price: 2999, image: "https://i.pinimg.com/1200x/3c/3b/a4/3c3ba48dcf897ffd5ae4277b4220320e.jpg" },
  { id: 3, name: "Denim Jeans", price: 1999, image: "https://i.pinimg.com/736x/b9/ff/09/b9ff093ea3cce0151a1ca634a6a1b38a.jpg" },
  { id: 4, name: "Hoodie Sweatshirt", price: 2499, image: "https://i.pinimg.com/1200x/3c/99/28/3c99284925a5e99114bac204b409a7f1.jpg" },
  { id: 5, name: "Sneakers Shoes", price: 3499, image: "https://i.pinimg.com/1200x/f3/a5/7c/f3a57cda5b4675ac6b1364e34244a349.jpg" },
  { id: 6, name: "Formal Shirt", price: 1499, image: "https://i.pinimg.com/736x/1d/4b/97/1d4b977abc730b51672a3c394d5d2910.jpg" },
  { id: 7, name: "Leather Jacket", price: 5999, image: "https://i.pinimg.com/736x/a3/18/3c/a3183ccbc2cdbf4a53a79d2a8af2e185.jpg" },
  { id: 8, name: "Track Pants", price: 1299, image: "https://i.pinimg.com/736x/64/1c/3e/641c3e44a4a64db10835600fef18cd06.jpg" },
  { id: 9, name: "Kurti Set", price: 1599, image: "https://i.pinimg.com/736x/7c/98/c3/7c98c3a22fe854ee700a196a0cbff960.jpg" },
  { id: 10, name: "Ethnic Saree", price: 3999, image: "https://i.pinimg.com/736x/0d/22/0c/0d220ce9051fb79bf32bda59efcdd73d.jpg" }
],

  "Home & Living": [
  { id: 1, name: "Modern Sofa Set", price: 25999, image: "https://i.pinimg.com/1200x/ec/ec/d4/ececd4122f73d635a914d62d77116379.jpg" },
  { id: 2, name: "Wooden Dining Table", price: 18999, image: "https://i.pinimg.com/1200x/0e/7d/3b/0e7d3bac3bc6401b17ff4501f5d94d29.jpg" },
  { id: 3, name: "Queen Size Bed", price: 22999, image: "https://i.pinimg.com/736x/5d/ee/d5/5deed51832e4aafd8f27fb95d03d74cb.jpg" },
  { id: 4, name: "Wall Decor Frame", price: 1499, image: "https://i.pinimg.com/1200x/79/0b/fb/790bfb4691e92850200d6e444cea9bb2.jpg" },
  { id: 5, name: "LED Floor Lamp", price: 3499, image: "https://i.pinimg.com/1200x/a7/26/56/a72656d868268121aea16f11d6a9829e.jpg" },
  { id: 6, name: "Luxury Curtains", price: 1999, image: "https://i.pinimg.com/736x/5b/e4/4f/5be44f76df4c11e504fef55ab679b032.jpg" },
  { id: 7, name: "Carpet Rug", price: 2999, image: "https://i.pinimg.com/736x/f3/9f/12/f39f123559fe77a3e3a81af2dc60d7ca.jpg" },
  { id: 8, name: "Kitchen Storage Rack", price: 2499, image: "https://i.pinimg.com/1200x/22/b1/5f/22b15f686978999c43ca579bef287ebf.jpg" },
  { id: 9, name: "Indoor Plants Set", price: 999, image: "https://i.pinimg.com/736x/e1/e2/2d/e1e22d093d947329dd19d2ec69d18945.jpg" },
  { id: 10, name: "Bookshelf Organizer", price: 3999, image: "https://i.pinimg.com/736x/f7/38/ae/f738aefcb6641cb60b498522f1adaec2.jpg" }
],
  Accessories: [
  { id: 1, name: "Leather Wallet", price: 999, image: "https://i.pinimg.com/736x/95/d7/c0/95d7c0bb7a3f211b5634a7b02c4b9fd2.jpg" },
  { id: 2, name: "Stylish Sunglasses", price: 1499, image: "https://i.pinimg.com/1200x/1a/4f/6a/1a4f6ade9fa855bf5dc165c4e5c54d05.jpg" },
  { id: 3, name: "Analog Wrist Watch", price: 2499, image: "https://i.pinimg.com/1200x/2a/86/a7/2a86a77c49e57f3bda85e836f2437f83.jpg" },
  { id: 4, name: "Backpack Bag", price: 1999, image: "https://i.pinimg.com/1200x/f4/38/81/f43881414e4df20233e98905384a5849.jpg" },
  { id: 5, name: "Travel Duffel Bag", price: 2999, image: "https://i.pinimg.com/1200x/84/34/28/8434285b35ef77514e89509f4836dd4e.jpg" },
  { id: 6, name: "Fashion Belt", price: 799, image: "https://i.pinimg.com/736x/47/7c/0d/477c0d3b9ce963d7a9645220e0173698.jpg" },
  { id: 7, name: "Cap & Hat", price: 499, image: "https://i.pinimg.com/736x/96/a5/a9/96a5a9af0321189fe958663a0256be29.jpg" },
  { id: 8, name: "Jewellery Set", price: 3499, image: "https://i.pinimg.com/736x/63/77/8c/63778ca6c6f38b4f733f06a14c3435ec.jpg" },
  { id: 9, name: "Handbag Purse", price: 2599, image: "https://i.pinimg.com/736x/4d/6e/21/4d6e21d7347c5e8c39e5af54010e723e.jpg" },
  { id: 10, name: "Phone Case Cover", price: 499, image: "https://i.pinimg.com/1200x/c0/2d/88/c02d8815b3954919a9fc2e6b5143f7a8.jpg" }
],

  "Beauty Care": [
  { id: 1, name: "Face Cream", price: 599, image: "https://i.pinimg.com/736x/28/35/af/2835afd1da9f2e1dc2f8d463bc57d98c.jpg" },
  { id: 2, name: "Perfume Spray", price: 1999, image: "https://i.pinimg.com/736x/5f/2b/a3/5f2ba3d7048903ac4b6b4d29fdff1440.jpg" },
  { id: 3, name: "Makeup Kit", price: 3499, image: "https://i.pinimg.com/1200x/cb/30/95/cb3095ce039c3ec5797ac8f641aa6b30.jpg" },
  { id: 4, name: "Hair Dryer", price: 2499, image: "https://i.pinimg.com/736x/03/c6/3e/03c63e03ee225139b2c91f27621f9350.jpg" },
  { id: 5, name: "Lipstick Set", price: 999, image: "https://i.pinimg.com/736x/c8/a5/c2/c8a5c244721bf4ff7a14769f211d40bd.jpg" },
  { id: 6, name: "Face Wash", price: 399, image: "https://i.pinimg.com/736x/fa/e7/0e/fae70e3f19c47aa8ea9240cd4fde1361.jpg" },
  { id: 7, name: "Body Lotion", price: 699, image: "https://i.pinimg.com/1200x/92/90/ce/9290cee901b9c9df72604ebe542610ed.jpg" },
  { id: 8, name: "Hair Straightener", price: 2999, image: "https://i.pinimg.com/1200x/96/2c/21/962c2109e988b1e1104e0ee6a693f3d5.jpg" },
  { id: 9, name: "Nail Polish Set", price: 799, image: "https://i.pinimg.com/1200x/71/c2/60/71c2602a2ffb4b7e8827a277c3df25b7.jpg" },
  { id: 10, name: "Skin Care Combo", price: 2499, image: "https://i.pinimg.com/736x/62/31/a5/6231a59fef5c63c21947e7abd4d2f0ec.jpg" }
],
};

export default function Landing() {
  const nav = useNavigate();
  const [selected, setSelected] = useState("Electronics");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const addToCart = (item) => {
    const updated = [...cart, item];
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    alert(item.name + " added to cart");
  };

  return (
    <div className="landing">

      {/* NAVBAR */}
      <div className="navbar">
        <h2 onClick={() => nav("/landing")}>ShopX</h2>

        <div className="nav-links">
          <span onClick={() => nav("/landing")}>Home</span>
          <span>Categories</span>
          <span>Shop</span>
          <span onClick={() => nav("/cart")}>
            Cart ({cart.length})
          </span>
        </div>
      </div>

      {/* HERO */}
      <div className="hero">
        <h1>Premium Shopping Experience</h1>
        <p>Best deals on top brands</p>
      </div>

      <div className="content">

        {/* SIDEBAR */}
        <div className="sidebar">
          {categories.map((cat) => (
            <p key={cat} onClick={() => setSelected(cat)}>
              {cat}
            </p>
          ))}
        </div>

        {/* PRODUCTS */}
        <div className="products">
          {allProducts[selected].map((p) => (
            <div className="card" key={p.id}>
              <img src={p.image} alt={p.name} />
              <h4>{p.name}</h4>
              <p>₹{p.price}</p>
              <button onClick={() => addToCart(p)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
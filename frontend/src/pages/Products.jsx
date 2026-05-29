import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const logout = () => {

    // remove token
    localStorage.removeItem("token");

 

    alert("Logout Success");

    navigate("/");
  };

//   const instamartProducts = [
//     {
//       id: 1,
//       name: "Amul Full Cream Milk 1L",
//       price: 68,
//       mrp: 72,
//       rating: 4.5,
//       category: "Dairy",
//       image:
//         "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=300&fit=crop",
//     },

//     {
//       id: 2,
//       name: "Fortune Sunflower Oil 1L",
//       price: 145,
//       mrp: 160,
//       rating: 4.3,
//       category: "Oils",
//       image:
//         "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=300&fit=crop",
//     },
//   ];


 const instamartProducts = [
  {
    id: 1,
    name: "Amul Full Cream Milk 1L",
    price: 68,
    mrp: 72,
    rating: 4.5,
    category: "Dairy",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=300&fit=crop"
  },
  {
    id: 2,
    name: "Fortune Sunflower Oil 1L",
    price: 145,
    mrp: 160,
    rating: 4.3,
    category: "Oils",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=300&fit=crop"
  },
  {
    id: 3,
    name: "Aashirvaad Whole Wheat Atta 5kg",
    price: 280,
    mrp: 310,
    rating: 4.6,
    category: "Staples",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=300&fit=crop"
  },
  {
    id: 4,
    name: "Tata Salt 1kg",
    price: 24,
    mrp: 26,
    rating: 4.7,
    category: "Staples",
    image: "https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?w=300&h=300&fit=crop"
  },
  {
    id: 5,
    name: "Fresh Tomatoes 500g",
    price: 35,
    mrp: 40,
    rating: 4.2,
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=300&h=300&fit=crop"
  },
  {
    id: 6,
    name: "Onion 1kg",
    price: 42,
    mrp: 48,
    rating: 4.1,
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=300&h=300&fit=crop"
  },
  {
    id: 7,
    name: "Banana Robusta (6 pcs)",
    price: 45,
    mrp: 50,
    rating: 4.4,
    category: "Fruits",
    image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=300&h=300&fit=crop"
  },
  {
    id: 8,
    name: "Red Apple Premium 4 pcs",
    price: 130,
    mrp: 150,
    rating: 4.5,
    category: "Fruits",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=300&fit=crop"
  },
  {
    id: 9,
    name: "Britannia Good Day Butter Cookies 200g",
    price: 30,
    mrp: 35,
    rating: 4.6,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&h=300&fit=crop"
  },
  {
    id: 10,
    name: "Haldiram's Aloo Bhujia 200g",
    price: 65,
    mrp: 70,
    rating: 4.5,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1621447504864-d8686e12698c?w=300&h=300&fit=crop"
  },
  {
    id: 11,
    name: "Maggi 2-Minute Noodles Masala (Pack of 6)",
    price: 108,
    mrp: 120,
    rating: 4.7,
    category: "Instant Food",
    image: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=300&h=300&fit=crop"
  },
  {
    id: 12,
    name: "Parle-G Original Biscuits 800g",
    price: 55,
    mrp: 60,
    rating: 4.8,
    category: "Biscuits",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&h=300&fit=crop"
  },
  {
    id: 13,
    name: "Nescafe Classic Instant Coffee 100g",
    price: 220,
    mrp: 250,
    rating: 4.5,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop"
  },
  {
    id: 14,
    name: "Tata Tea Gold 500g",
    price: 245,
    mrp: 265,
    rating: 4.6,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=300&h=300&fit=crop"
  },
  {
    id: 15,
    name: "Amul Butter 500g",
    price: 270,
    mrp: 285,
    rating: 4.7,
    category: "Dairy",
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&h=300&fit=crop"
  },
  {
    id: 16,
    name: "Mother Dairy Curd 400g",
    price: 46,
    mrp: 50,
    rating: 4.4,
    category: "Dairy",
    image: "https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=300&h=300&fit=crop"
  },
  {
    id: 17,
    name: "Colgate Strong Teeth Toothpaste 300g",
    price: 99,
    mrp: 115,
    rating: 4.5,
    category: "Personal Care",
    image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=300&h=300&fit=crop"
  },
  {
    id: 18,
    name: "Dove Soap Bar 75g (Pack of 4)",
    price: 180,
    mrp: 200,
    rating: 4.6,
    category: "Personal Care",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop"
  },
  {
    id: 19,
    name: "Surf Excel Easy Wash Detergent 1kg",
    price: 120,
    mrp: 135,
    rating: 4.5,
    category: "Household",
    image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=300&h=300&fit=crop"
  },
  {
    id: 20,
    name: "Vim Dishwash Liquid 750ml",
    price: 89,
    mrp: 99,
    rating: 4.4,
    category: "Household",
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=300&h=300&fit=crop"
  },
  {
    id: 21,
    name: "Eggs Fresh Farm (Pack of 12)",
    price: 96,
    mrp: 108,
    rating: 4.5,
    category: "Eggs & Meat",
    image: "https://images.unsplash.com/photo-1569127959161-2b1297b2d9a6?w=300&h=300&fit=crop"
  },
  {
    id: 22,
    name: "Dettol Original Handwash 250ml",
    price: 75,
    mrp: 85,
    rating: 4.6,
    category: "Personal Care",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=300&h=300&fit=crop"
  },
  {
    id: 23,
    name: "India Gate Basmati Rice 1kg",
    price: 125,
    mrp: 140,
    rating: 4.7,
    category: "Staples",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop"
  },
  {
    id: 24,
    name: "Catch Black Pepper Powder 50g",
    price: 65,
    mrp: 72,
    rating: 4.3,
    category: "Spices",
    image: "https://images.unsplash.com/photo-1599909533731-5b4c8e81c0a0?w=300&h=300&fit=crop"
  },
  {
    id: 25,
    name: "MTR Masala Dosa Mix 500g",
    price: 95,
    mrp: 110,
    rating: 4.4,
    category: "Instant Food",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&h=300&fit=crop"
  },
  {
    id: 26,
    name: "Paper Boat Aam Panna 1L",
    price: 85,
    mrp: 95,
    rating: 4.5,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=300&h=300&fit=crop"
  },
  {
    id: 27,
    name: "Tropicana Orange Juice 1L",
    price: 120,
    mrp: 135,
    rating: 4.4,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=300&h=300&fit=crop"
  },
  {
    id: 28,
    name: "Borosil Glass Water Bottle 750ml",
    price: 399,
    mrp: 450,
    rating: 4.6,
    category: "Kitchen",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=300&fit=crop"
  },
  {
    id: 29,
    name: "Fresh Coriander Leaves 100g",
    price: 15,
    mrp: 18,
    rating: 4.2,
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=300&h=300&fit=crop"
  },
  {
    id: 30,
    name: "Organic Green Spinach 250g",
    price: 28,
    mrp: 32,
    rating: 4.3,
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=300&fit=crop"
  }
]; 


  return (
    <div>

      {/* Navbar */}

      <div style={styles.navbar}>

        <h2 style={styles.logo}>
          Fresh Grocery
        </h2>

        <button
          style={styles.logoutBtn}
          onClick={logout}
        >
          Logout
        </button>

      </div>

      {/* Products */}

      <div style={styles.container}>

        {instamartProducts.map((item) => (

          <div key={item.id} style={styles.card}>

            <img
              src={item.image}
              alt={item.name}
              style={styles.image}
            />

            <h2>{item.name}</h2>

            <p>{item.category}</p>

            <p>⭐ {item.rating}</p>

            <p>
              <span style={styles.price}>
                ₹{item.price}
              </span>

              <span style={styles.mrp}>
                ₹{item.mrp}
              </span>
            </p>

            <button style={styles.button}>
              Add To Cart
            </button>


            <button style={styles.button1} >Buy Now</button>

          </div>
        ))}

      </div>

    </div>
  );
};


export default Login;

const styles = {

  navbar: {
    width: "100%",
    height: "70px",
    backgroundColor: "green",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0px 20px",
    boxSizing: "border-box",
    position: "sticky",
    top: 0,
  },

  logo: {
    margin: 0,
  },

  logoutBtn: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "white",
    color: "green",
    fontWeight: "bold",
    cursor: "pointer",
  },

  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
    gap: "20px",
    padding: "20px",
  },

  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    textAlign: "center",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
  },

  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "10px",
  },

  price: {
    color: "green",
    fontWeight: "bold",
    marginRight: "10px",
    fontSize: "20px",
  },

  mrp: {
    textDecoration: "line-through",
    color: "gray",
  },

  button: {
    padding: "10px 20px",
    border: "none",
    backgroundColor: "green",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
  },

  button1: {
    padding: "10px 20px",
    border: "none",
    backgroundColor: "yellow",
    color: "black",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
    marginLeft:"20px"
  },
};
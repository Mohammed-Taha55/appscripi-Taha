"use client";
import { useState, useEffect } from "react";
import styles from "../styles/Hero.module.css";



export default function Hero() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const [sort, setSort] = useState("recommended");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFiltered(data);
        setLoading(false);
      });
  }, []);

  const filterCategory = (cat) => {
    setCategory(cat);
    if (cat === "all") {
      setFiltered(products);
    } else {
      setFiltered(products.filter((p) => p.category === cat));
    }
  };

  const sortProducts = (type) => {
    setSort(type);
    let sorted = [...filtered];

    if (type === "price_low") sorted.sort((a, b) => a.price - b.price);
    if (type === "price_high") sorted.sort((a, b) => b.price - a.price);
    if (type === "newest") sorted.sort((a, b) => b.id - a.id);

    setFiltered(sorted);
  };

  return (
    <div className={styles.hero}>

     
      <div className={styles.filtersSection}>
        <h3>Filters</h3>

        <div className={styles.filterBlock}>
          <label>Category</label>
          <select
            value={category}
            onChange={(e) => filterCategory(e.target.value)}
          >
            <option value="all">All</option>
            <option value="men's clothing">Men</option>
            <option value="women's clothing">Women</option>
            <option value="electronics">Electronics</option>
            <option value="jewelery">Jewelery</option>
          </select>
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div className={styles.contentSection}>

        {/* SORT BAR */}
        <div className={styles.sortBar}>

          <select value={sort} onChange={(e) => sortProducts(e.target.value)}>
            <option value="recommended">Recommended</option>
            <option value="newest">Newest First</option>
            <option value="price_high">Price: High → Low</option>
            <option value="price_low">Price: Low → High</option>
          </select>
        </div>

        
        <div className={styles.productsGrid}>
          {loading ? (
            <p>Loading...</p>
          ) : (
            filtered.map((item) => (
              <div className={styles.productCard} key={item.id}>
                <img src={item.image} alt={item.title} />
                <h4>{item.title}</h4>
                <p>${item.price}</p>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}





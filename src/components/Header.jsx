"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "../styles/Header.module.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.topBar}>
          <button className={styles.menuBtn} onClick={toggleMenu}>
            ☰
          </button>

          <div className={styles.brand}>
            <Image
              src="/assets/logo.svg"
              alt="Logo"
              width={28}
              height={28}
            />
            <h2 className={styles.title}>WEB STORE</h2>
          </div>

          <div className={styles.actionIcons}>
            <button>
              <Image src="/assets/magnifying.svg" alt="Search" width={22} height={22} />
            </button>
            <button>
              <Image src="/assets/heart.svg" alt="Wishlist" width={22} height={22} />
            </button>
            <button>
              <Image src="/assets/shopping.svg" alt="Cart" width={22} height={22} />
            </button>
            <button>
              <Image src="/assets/account.svg" alt="Account" width={22} height={22} />
            </button>
          </div>
        </div>

        <nav className={`${styles.nav} ${menuOpen ? styles.open : ""}`}>
          <a href="#">SHOP</a>
          <a href="#">SKILLS</a>
          <a href="#">STORIES</a>
          <a href="#">ABOUT</a>
          <a href="#">CONTACT</a>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1>DISCOVER OUR PRODUCTS</h1>
          <p>
            We bring you carefully selected products with reliable quality and fair pricing.
          </p>
        </div>
      </section>
    </>
  );
}

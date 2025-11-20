import styles from "../styles/Footer.module.css";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      
      <div className={styles.topSection}>
        {/* left side */}
        <div className={styles.newsBox}>
          <h3>BE THE FIRST TO KNOW</h3>
          <p>Sign up for updates from Web Store.</p>

          <div className={styles.inputWrap}>
            <input type="email" placeholder="Enter your email" />
            <button>SUBSCRIBE</button>
          </div>
        </div>

        {/* right side */}
        <div className={styles.contactBox}>
          <h4>CONTACT US</h4>
          <p>+91 999-888000</p>
          <p>customercare@webstore.com</p>

          <h4>CURRENCY</h4>
          <p>USD</p>
          <span className={styles.note}>
            All transactions are processed in Euros with conversion applied.
          </span>
        </div>
      </div>

      <hr className={styles.divider} />

      <div className={styles.bottomSection}>
        <div className={styles.col}>
          <h4>Web store</h4>
          <a>About Us</a>
          <a>Stories</a>
          <a>Artisans</a>
          <a>Boutiques</a>
          <a>Contact Us</a>
          <a>EU Compliance Docs</a>
        </div>

        <div className={styles.col}>
          <h4>QUICK LINKS</h4>
          <a>Orders & Shipping</a>
          <a>Join / Login as Seller</a>
          <a>Payment & Pricing</a>
          <a>Return & Refunds</a>
          <a>FAQs</a>
          <a>Privacy Policy</a>
          <a>Terms & Conditions</a>
        </div>

        <div className={styles.col}>
          <h4>FOLLOW US</h4>
          <div className={styles.socials}>
            <Image src="/assets/linkedin.svg" alt="LinkedIn" width={25} height={25} />
          </div>

          <h4>Web Store ACCEPTS</h4>
          <div className={styles.paymentIcons}>
            <Image src="/assets/google.svg" alt="Google Pay" width={28} height={28} />
            <Image src="/assets/card.svg" alt="Card" width={28} height={28} />
          </div>
        </div>
      </div>

      <div className={styles.copy}>
        © 2025 Web Store — All rights reserved.
      </div>

      <div className={styles.signature}>
        - Mohammed Taha
      </div>
    </footer>
  );
}


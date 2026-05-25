import { NavLink } from "react-router-dom";

import styles from "./PageNav.module.css";
import Logo from "./Logo";

function PageNave() {
  return (
    <nav className={styles.nav}>
      <Logo />
      <ul>
        <li>
          <NavLink to="/product">Product</NavLink>
        </li>
        <li>
          {/* <Link to="/product">Product</Link> */}
          <NavLink to="/price">Pricing</NavLink>
        </li>
        <li>
          {/* <Link to="/price">Pricing</Link> */}
          <NavLink to="/login" className={styles.ctaLink}>
            Login
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default PageNave;

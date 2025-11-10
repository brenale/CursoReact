import React from 'react';
import styles from './header.module.css';

const HeaderListItem = ({children,}: React.LiHTMLAttributes<HTMLLIElement>) => {
  return <li className={styles.menuitem}>{children}</li>;
};

export default HeaderListItem;
import { createContext, MouseEvent, PropsWithChildren, useContext, useState } from 'react';
import styles from './simple-nav.module.css';

export type SimpleNavProps = {
  className?: string;
  defaultValue: string;
};

type NavContextType = {
  activeItem: string;
  setActiveItem: (id: string) => void;
};

const NavContext = createContext<NavContextType | null>(null);

export function SimpleNav(props: PropsWithChildren<SimpleNavProps>) {
  const { className, children, defaultValue } = props;
  const [activeItem, setActiveItem] = useState(defaultValue);
  return (
    <NavContext.Provider value={{ activeItem, setActiveItem }}>
      <div className={className}>
        {children}
      </div>
    </NavContext.Provider>
  );
}

export type NavItemLinkProps = {
  value: string;
}

export function NavItemLink(props: PropsWithChildren<NavItemLinkProps>) {
  const { children, value } = props;
  const { activeItem, setActiveItem } = useContext(NavContext)!;
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    setActiveItem(value);
  }
  const classes = [styles.nav];
  if (activeItem === value) {
    classes.push(styles.selected);
  }
  return (
    <a href="/" onClick={handleClick} className={classes.join(' ')}>{children}</a>
  );
}

export type NavItemProps = {
  value: string;
};

export function NavItem(props: PropsWithChildren<NavItemProps>) {
  const { value, children } = props;
  const { activeItem } = useContext(NavContext)!;
  return (
    value === activeItem ? children : null
  );
}

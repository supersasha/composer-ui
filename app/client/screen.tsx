'use client'

import { NavItem, NavItemLink, SimpleNav } from "./simple-nav";
import { SynthBuilder } from "./synth-builder";
import { VariationsBuilder } from "./var-builder";
import styles from './screen.module.css';

export function Screen() {
  return (
    <SimpleNav className={styles.screenContainer} defaultValue="synth-builder">
      <nav className={styles.screenNav}>
        <NavItemLink value="synth-builder">Synth</NavItemLink>
        <NavItemLink value="variations">Variations</NavItemLink>
      </nav>

      <NavItem value="synth-builder">
        <SynthBuilder/>
      </NavItem>
      <NavItem value="variations">
        <VariationsBuilder/>
      </NavItem>
    </SimpleNav>
  );
}

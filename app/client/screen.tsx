'use client'

import { NavItem, NavItemLink, SimpleNav } from "./simple-nav";
import { SynthBuilder } from "./synth-builder";
import { VariationsBuilder } from "./var-builder";

export function Screen() {
  return (
    <SimpleNav
      className="
        grid
        grid-cols-[auto_minmax(0,3fr)_1fr]
        grid-rows-[auto_auto_minmax(0,1fr)]
        h-screen
      "
      defaultValue="synth-builder"
    >
      <nav className="row-start-1 col-span-full p-1 bg-[#234]">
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

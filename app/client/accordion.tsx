import { createContext, PropsWithChildren, ReactElement, useContext } from 'react';

type AccordionCtxType = {
  selectedItem?: string;
  setSelectedItem: (item?: string) => void;
}
const AccordionCtx = createContext<AccordionCtxType | null>(null);

type AccordionProps = {
  selectedItem?: string;
  onItemChanged: (item?: string) => void;
  children?: ReactElement<AccordionItemProps>[];
}

export function Accordion(props: AccordionProps) {
  const { children, selectedItem, onItemChanged } = props;

  console.log('Accordion selItem:', selectedItem);

  return (
    <AccordionCtx.Provider value={{ selectedItem, setSelectedItem: onItemChanged}}>
      <div className="grid gap-0.5">
        {children}
      </div>
    </AccordionCtx.Provider>
  );
}

type AccordionItemProps = {
  item: string;
  caption: string;
}

export function AccordionItem(props: PropsWithChildren<AccordionItemProps>) {
  const { caption, item, children } = props;
  const { selectedItem, setSelectedItem } = useContext(AccordionCtx)!;

  function handleClick() {
    if (item === selectedItem) {
      console.log('click1');
      setSelectedItem(undefined);
    } else {
      console.log('click2');
      setSelectedItem(item);
    }
  }

  console.log('selectedItem:', selectedItem);
  console.log('item:', item);
  return (
    <div>
      <div className="cursor-pointer bg-[#456] p-2 text-white text-center" onClick={handleClick}>{caption}</div>
      { selectedItem === item &&
        <div>
          {children}
        </div>
      }
    </div>
  );
}


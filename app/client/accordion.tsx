import { createContext, PropsWithChildren, ReactElement, useContext, useState } from 'react';

type AccordionCtxType = {
  selectedItem: string;
  setSelectedItem: (caption: string) => void;
}
const AccordionCtx = createContext<AccordionCtxType | null>(null);

type AccordionProps = {
  children?: ReactElement<AccordionItemProps>[];
}

export function Accordion(props: AccordionProps) {
  const { children } = props;
  const [selectedItem, setSelectedItem] = useState('');
  return (
    <AccordionCtx.Provider value={{ selectedItem, setSelectedItem}}>
      <div className="grid gap-0.5">
        {children}
      </div>
    </AccordionCtx.Provider>
  );
}

type AccordionItemProps = {
  caption: string;
}

export function AccordionItem(props: PropsWithChildren<AccordionItemProps>) {
  const { caption, children } = props;
  const { selectedItem, setSelectedItem } = useContext(AccordionCtx)!;

  function handleClick() {
    if (caption === selectedItem) {
      setSelectedItem('');
    } else {
      setSelectedItem(caption);
    }
  }

  return (
    <div>
      <div className="cursor-pointer bg-[#456] p-2 text-white text-center" onClick={handleClick}>{caption}</div>
      { selectedItem === caption &&
        <div className="mt-2">
          {children}
        </div>
      }
    </div>
  );
}


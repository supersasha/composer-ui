import { cn } from './utils';

export type CloseButtonProps = {
  className?: string;
  onClick?: () => void;
};

export function CloseButton(props: CloseButtonProps) {
  const { className = '', onClick } = props;
  const classes = cn(
    'w-3 h-3 cursor-pointer hover:bg-[crimson] [&_line]:stroke-[beige] [&_line]:stroke-16',
    className,
  );
  return (
    <div className={classes}>
      <svg className="block" width="100%" height="100%" viewBox="0 0 120 120" onClick={(event) => {
        event.stopPropagation();
        onClick?.();
      }}>
        <line x1={20} y1={20} x2={100} y2={100}></line>
        <line x1={100} y1={20} x2={20} y2={100}></line>
      </svg>
    </div>
  );
}

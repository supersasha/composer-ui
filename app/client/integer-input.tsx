import { ChangeEvent, FocusEvent, useEffect, useState } from "react";

export type IntegerInputProps = {
  id: string;
  min?: number;
  max?: number;
  dflt?: number;
  onChange?: (val: number) => void;
  className?: string;
}

export function IntegerInput(props: IntegerInputProps) {
  const { id, min = -1000, max = 1000, dflt = 0, onChange, className } = props;

  const [value, setValue] = useState(dflt.toString());

  useEffect(() => {
    setValue(dflt.toString());
  }, [dflt]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const val = e.currentTarget.value;
    if (val.match(/^-?([1-9][0-9]*)?$/)) {
      setValue(val);
    }
  }

  function handleBlur(_e: FocusEvent<HTMLInputElement>) {
    const val = parseInt(value, 10);
    if (isNaN(val)) {
      setValue(dflt.toString());
      onChange?.(dflt);
    } else if (val < min) {
      setValue(min.toString());
      onChange?.(min);
    } else if (val > max) {
      setValue(max.toString());
      onChange?.(max);
    } else {
      setValue(val.toString());
      onChange?.(val);
    }
  }

  return (
    <input
      className={className}
      id={id}
      type="text"
      value={value}
      onChange={handleChange}
      onBlur={handleBlur}
      size={1}
    />
  );
}

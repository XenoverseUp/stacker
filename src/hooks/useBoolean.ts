import { useState } from "react";

export default function useBoolean(initial: boolean) {
  const [state, setState] = useState(initial);

  const setValue = setState(true);
  const resetValue = setState(false);
  const toggleValue = setState((state) => !state);

  return [state, setValue, resetValue, toggleValue];
}

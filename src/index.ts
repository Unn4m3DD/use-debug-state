import { useState, useCallback } from "react";

/**
 * A React hook that adds debugging capabilities to useState
 * @param initialState - The initial state value
 * @returns A tuple containing the state value and a setter function with debugging
 */
export function useDebugState<T>(
  initialState: T
): [T, (value: T | ((prevState: T) => T)) => void] {
  const [state, setState] = useState<T>(initialState);

  const setDebugState = useCallback((value: T | ((prevState: T) => T)) => {
    debugger;
    setState(value);
  }, []);

  return [state, setDebugState];
}

export default useDebugState;

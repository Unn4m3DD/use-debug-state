import { useState, useCallback } from "react";

/**
 * A React hook that adds debugging capabilities to useState
 * @param initialState - The initial state value
 * @param listener - A function to be called when the state changes
 * @returns A tuple containing the state value and a setter function with debugging
 */
export function useDebugState<T>(
  initialState: T,
  listener: (value: T) => void
): [T, (value: T | ((prevState: T) => T)) => void] {
  const [state, setState] = useState<T>(initialState);

  const setDebugState = useCallback((value: T | ((prevState: T) => T)) => {
    const newValue =
      typeof value === "function" ? (value as any)(state) : value;
    listener?.(newValue);
    setState(newValue);
  }, []);

  return [state, setDebugState];
}

export default useDebugState;

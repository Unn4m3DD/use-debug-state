# use-debug-state

A React hook that adds debugging capabilities to `useState` by automatically calling a listener function when state changes.

## Installation

```bash
npm install use-debug-state
```

## Usage

```tsx
import { useDebugState } from 'use-debug-state';

function MyComponent() {
  const [count, setCount] = useDebugState(0, (newValue) => {
    console.log('Count changed to:', newValue);
  });

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

## Features

- **TypeScript Support**: Full TypeScript support with proper type inference
- **ESM Support**: Built as an ES module for modern bundlers
- **State Change Listener**: Automatically calls a callback when state changes
- **React 16.8+**: Compatible with all React versions that support hooks

## API

### `useDebugState<T>(initialState: T, listener: (value: T) => void): [T, (value: T | ((prevState: T) => T)) => void]`

Returns a tuple containing:
- The current state value
- A setter function that calls the listener before updating state

#### Parameters

- `initialState`: The initial value for the state
- `listener`: A function that gets called whenever the state changes, receiving the new value as parameter

#### Returns

- `state`: The current state value
- `setState`: A function to update the state (calls listener before updating)

## Examples

### Basic usage with console logging
```tsx
const [user, setUser] = useDebugState(null, (newUser) => {
  console.log('User updated:', newUser);
});
```

### With custom debugging logic
```tsx
const [data, setData] = useDebugState([], (newData) => {
  console.log('Data length:', newData.length);
  console.log('Data:', newData);
});
```

### Using function updater
```tsx
const [count, setCount] = useDebugState(0, (newCount) => {
  console.log('Count changed to:', newCount);
});

// This will call the listener with the new value
setCount(prev => prev + 1);
```

## License

MIT

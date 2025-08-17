# use-debug-state

A React hook that adds debugging capabilities to `useState` by automatically adding a `debugger` statement to the setter function.

## Installation

```bash
npm install use-debug-state
```

## Usage

```tsx
import { useDebugState } from 'use-debug-state';

function MyComponent() {
  const [count, setCount] = useDebugState(0);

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
- **Debugging**: Automatically pauses execution when DevTools is open
- **React 16.8+**: Compatible with all React versions that support hooks

## API

### `useDebugState<T>(initialState: T): [T, (value: T | ((prevState: T) => T)) => void]`

Returns a tuple containing:
- The current state value
- A setter function that triggers a debugger breakpoint before updating state

#### Parameters

- `initialState`: The initial value for the state

#### Returns

- `state`: The current state value
- `setState`: A function to update the state (triggers debugger)

## Development

```bash
# Install dependencies
npm install

# Build the library
npm run build

# Watch for changes during development
npm run dev

# Clean build artifacts
npm run clean
```

## License

MIT

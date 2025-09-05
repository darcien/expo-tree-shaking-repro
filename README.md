# Expo 54 Tree Shaking Test

- [Expo Tree shaking](https://docs.expo.dev/guides/tree-shaking/)
- [Expo react-native-svg](https://docs.expo.dev/versions/latest/sdk/svg/)

When tree shaking is enabled, the web app crash with this error after
rendering:
```
Uncaught TypeError: Cannot redefine property: default
    at Object.defineProperty (<anonymous>)
    at svg.tsx:1:1
    at index.tsx:3:1
```

```js
// node_modules/react-native-svg/lib/module/index.js
'use client';

export * from './ReactNativeSVG';
export { default } from './ReactNativeSVG'; // <- crash here
//# sourceMappingURL=index.js.map
```

## Running

Install dependencies

```
pnpm install
```

Setup .env files to enable experimental tree shaking

```
cp .env.example .env
```

Build the app for production and serve it locally

```
pnpm serve:prod
```

Run Expo Atlas on built app for inspecting bundles

```
pnpm analyze
```

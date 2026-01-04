# Mini E-Commerce Project

A responsive, high-performance Mini E-Commerce application built with React, focusing on clean code, state management, and optimized UI/UX.

## Features

Feature Description :-
 **API Integration** Fetches 100 products from DummyJSON API. |]
 **Advanced Search** Implemented with **Debouncing** to reduce unnecessary re-renders. 
 **Multi-Filter** Search, Category, and Price Sort (Low/High) work together seamlessly. 
 **Cart Logic**  Add/Remove/Update quantity with real-time total calculation. |
 **Stock Management** Prevents adding items beyond available stock with red-alert UI feedback. 
 **Persistence**  **LocalStorage** integration ensures the cart is saved on page refresh. 

## Technical Highlights

- **Performance Optimization**: Used `useMemo` for heavy filtering logic and `React.memo` for Product Components to satisfy the "no unnecessary re-render" requirement.
- **State Modeling**: Managed complex state transitions for the cart and filters using React Hooks (`useState`, `useEffect`).
- **Modern CSS**: Pure CSS implementation using Flexbox, CSS Grid, and backdrop-filters for a minimalist, modern UI.

## How to Run

1. Clone or extract the project.
2. Open terminal in the project folder.
3. Run `npm install` to install dependencies.
4. Run `npm run dev` to start the application.
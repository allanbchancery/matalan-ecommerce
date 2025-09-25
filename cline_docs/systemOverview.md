# Matalan E-commerce System Overview

## Project Structure
```
matalan-ecommerce/
├── src/
│   ├── app/                 # Next.js App Router pages
│   ├── components/          # Reusable UI components
│   ├── lib/                 # Utilities and configurations
│   └── types/               # TypeScript type definitions
├── public/                  # Static assets
├── cline_docs/              # Project documentation
└── package.json
```

## Key Components
- **Layout Components**: Header, Footer, Navigation
- **Product Components**: ProductCard, ProductGrid, ProductDetail
- **Basket Components**: BasketSidebar, BasketItem
- **Form Components**: SearchBar, Filters, CheckoutForm
- **UI Components**: Button, Modal, Loading states

## Data Flow
1. **Apollo Client** connects to Matalan GraphQL API
2. **React Components** trigger GraphQL queries/mutations
3. **Local State** manages basket, user session
4. **Server Components** handle SSR for SEO-critical pages
5. **Client Components** handle interactivity

## API Integration
- **Endpoint**: https://horizon-api.www.matalan.co.uk/graphql
- **Authentication**: Token-based for user operations
- **Caching**: Apollo Client intelligent caching
- **Error Handling**: User-friendly error states

## State Management
- **Apollo Client**: Server state (products, user data)
- **React Context**: Client state (basket, UI state)
- **Local Storage**: Persisted basket data
- **URL State**: Search params for filters

## Performance Features
- **ISR/SSG**: Static generation for product pages
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Route-based and component-based
- **Bundle Optimization**: Tree shaking, minification

## Recent Changes
- Initial project setup with Next.js 15
- Apollo Client and GraphQL dependencies installed
- Documentation structure established
- Foundation for component architecture laid

## Dependencies
- **External APIs**: Matalan Horizon GraphQL API
- **Libraries**: Apollo Client, Headless UI, Lucide React
- **Tools**: Next.js, TypeScript, Tailwind CSS, ESLint

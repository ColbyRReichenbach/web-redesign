# Zenoti Webstore Clone

A functionally identical clone of the Massage Heights Zenoti Webstore, built with **Next.js (App Router)** and **Tailwind CSS**.

## Features

- **Atomic Component Design**: Reusable components (`ServiceCard`, `CategorySidebar`, `Header`) matching the original atomic structure.
- **Dynamic Filtering**: Filter services by category and search term.
- **Responsive Layout**: Works on Desktop and Mobile (using Tailwind's responsive prefixes).
- **Pixel-Perfect Styling**: Uses extracted colors (`#D37E59`, `#3B1E17`) and fonts (`Work Sans`).
- **Mock Data Layer**: Robust mock data structure that mirrors the Zenoti API response schema, allowing for easy drop-in replacement with real API calls.

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

3.  **Build for Production**:
    ```bash
    npm run build
    npm start
    ```

## Project Structure

-   `src/components/atoms`: Basic building blocks (Buttons, Inputs, Badges).
-   `src/components/molecules`: Complex UI elements (ServiceCard).
-   `src/components/organisms`: Major sections (Header, Sidebar, ServiceList).
-   `src/lib/mockData.ts`: Centralized data source.

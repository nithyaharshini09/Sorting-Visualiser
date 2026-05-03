# SortScape: Algorithm Visualizer

SortScape is a fully functional web-based tool for visualizing sorting algorithms. It helps users understand how algorithms like Bubble Sort, Selection Sort, and Insertion Sort work through step-by-step interactive animations.

## Features

- **Intermediate Stages**: Every step of the algorithm is stored, allowing users to navigate forward and backward.
- **Custom Input**: Users can input their own comma-separated array or generate a random one.
- **Animation Control**: Adjustable speed slider to control the pace of visualization.
- **Real-time Stats**: Displays the number of comparisons and swaps as the algorithm progresses.
- **Algorithm Intelligence**: Shows time complexity (Best, Average, Worst) and descriptions for each algorithm.
- **Responsive Design**: Modern, "hardware-tool" aesthetic inspired UI that works across devices.

## Algorithms Implemented

1. **Bubble Sort**: Simple comparison-based algorithm.
2. **Selection Sort**: In-place comparison sort.
3. **Insertion Sort**: Efficient for small data sets.

## Technical Stack

- **React 19**: Frontend framework.
- **TypeScript**: For type-safe development.
- **Tailwind CSS 4**: For modern utility styling.
- **Framer Motion (via motion/react)**: For smooth layout and height animations.
- **Lucide React**: For industrial/technical icons.

## How to Run Locally

1. Clone or download the project files.
2. Ensure you have [Node.js](https://nodejs.org/) installed.
3. Open a terminal in the project directory.
4. Install dependencies:
   ```bash
   npm install
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
6. Open your browser to the URL provided in the terminal (usually `http://localhost:3000`).

## Deployment

### GitHub Pages

1. Ensure the `base` property in `vite.config.ts` is set to your repository name if not at the root.
2. Build the project:
   ```bash
   npm run build
   ```
3. The production-ready files will be in the `dist/` directory.
4. You can use the `gh-pages` package to deploy:
   ```bash
   npm install --save-dev gh-pages
   ```
5. Add a `deploy` script to `package.json`:
   `"deploy": "gh-pages -d dist"`
6. Run `npm run deploy`.

---
*License: Apache-2.0*

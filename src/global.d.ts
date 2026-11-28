// Lets TypeScript (6.0+, which checks side-effect imports by default) accept
// `import '../styles/globals.css'`. Next.js handles the actual CSS bundling.
declare module '*.css';

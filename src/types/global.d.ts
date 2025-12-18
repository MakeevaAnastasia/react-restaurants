// Для поддержки SCSS modules в TypeScript
declare module '*.module.scss' {
  const content: Record<string, string>;
  export default content;
}
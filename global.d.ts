// Allow importing CSS files (processed by metro/NativeWind at bundle time)
declare module "*.css" {
  const content: string;
  export default content;
}

import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./App";
import "./index.css";

export const createRoot = ViteReactSSG(
  { routes },
  () => {
    // Providers and locale live inside LocaleShell / Layout.
  },
);

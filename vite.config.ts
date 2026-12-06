import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import svgr from "vite-plugin-svgr";

export default defineConfig({
    plugins: [react(), svgr()],
    dev: {
        sourcemap: { css: true },
    },
    legacy: {
        // react-google-autocomplete is CJS with `exports.default`; Vite 8's default interop double-wraps it.
        inconsistentCjsInterop: true,
    },
    resolve: {
        extensions: [".js", ".jsx", ".ts", ".tsx"],
    },
});

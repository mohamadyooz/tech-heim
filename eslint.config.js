import globals from "globals";
import pluginJs from "@eslint/js";
import pluginReact from "eslint-plugin-react";


/** @type {import('eslint').Linter.Config[]} */
export default [
  {files: ["**/*.{js,mjs,cjs,jsx}"]},
  {languageOptions: { globals: globals.browser }},
  // Ignore generated folders
  { ignores: ["dist/", "node_modules/"] },
  pluginJs.configs.recommended,
  // Use React plugin recommended rules, but turn off react-in-jsx-scope since we use the new JSX transform
  Object.assign({}, pluginReact.configs.flat.recommended, {
    // specify React version for eslint-plugin-react and turn off react-in-jsx-scope
    settings: {
      react: {
        version: "detect"
      }
    },
    rules: {
      ...pluginReact.configs.flat.recommended.rules,
      'react/react-in-jsx-scope': 'off'
    }
  }),
];
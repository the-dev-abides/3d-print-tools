/*
 * The lint configuration.
 *
 * Each available rule is on. A rule is off for one of three causes only:
 * 1. It contradicts a different rule.
 * 2. It contradicts Prettier.
 * 3. It is incompatible with a chosen framework.
 * A comment above each rule that is off gives the reason.
 * A comment above each rule with changed options gives the reason too.
 *
 * Result of the conflict research for the chosen frameworks:
 * - React, shadcn/ui, Vite, and Prettier have conflicts. See the rules below.
 * - Redux Toolkit has one conflict: prefer-readonly-parameter-types.
 * - React Router has one conflict: import-x/no-internal-modules.
 */
import { fixupPluginRules } from "@eslint/compat";
import comments from "@eslint-community/eslint-plugin-eslint-comments/configs";
import js from "@eslint/js";
import prettier from "eslint-config-prettier/flat";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import { importX } from "eslint-plugin-import-x";
import jsxA11y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

interface RuleWithMeta {
  readonly meta?: object;
}

const isDeprecated = (rule: RuleWithMeta): boolean =>
  typeof rule.meta === "object" &&
  "deprecated" in rule.meta &&
  Boolean(rule.meta.deprecated);

/*
 * Some plugins do not supply an `all` rule set.
 * This function makes the `all` rule set from the rules of a plugin.
 * A deprecated rule is not in the set, because its replacement is in the set.
 */
const allRules = (
  prefix: string,
  rules: Readonly<Record<string, RuleWithMeta>>,
): Record<string, "error"> =>
  Object.fromEntries(
    Object.entries(rules)
      .filter(([, rule]) => !isDeprecated(rule))
      .map(([name]) => [`${prefix}/${name}`, "error"]),
  );

/*
 * The largest number of imports that the lint configuration can have.
 * ESLint makes it necessary to import each plugin and each rule set here.
 */
const maxImportsInLintConfig = 12;

export default defineConfig(
  // Git worktrees of this repo are in `.claude`.
  globalIgnores(["dist", ".claude"]),
  {
    extends: [
      js.configs.all,
      /*
       * Off: some rules of ESLint core. The `all` rule set of
       * typescript-eslint turns them off. Each one contradicts its
       * replacement in typescript-eslint, or the TypeScript compiler does
       * the same check.
       */
      tseslint.configs.all,
      comments.recommended,
    ],
    files: ["**/*.{js,ts,tsx}"],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    linterOptions: {
      reportUnusedDisableDirectives: "error",
      reportUnusedInlineConfigs: "error",
    },
    plugins: {
      "import-x": importX,
      /*
       * `fixupPluginRules` lets a plugin for ESLint 9 operate in ESLint 10.
       * eslint-plugin-jsx-a11y and eslint-plugin-react do not support
       * ESLint 10 at this time.
       */
      "jsx-a11y": fixupPluginRules(jsxA11y),
      react: fixupPluginRules(react),
      "react-hooks": { rules: reactHooks.rules },
    },
    rules: {
      ...allRules("import-x", importX.rules),
      ...allRules("jsx-a11y", jsxA11y.rules ?? {}),
      ...react.configs.all.rules,
      ...allRules("react-hooks", reactHooks.rules),

      // A rule can be disabled in a file only with a written reason.
      "@eslint-community/eslint-comments/require-description": "error",

      /*
       * Options changed. The defaults are incompatible with React and ESLint.
       * A React component must have a PascalCase name.
       * ESLint and Vite define property names that are not in camelCase.
       * The other options are the defaults of the rule.
       */
      "@typescript-eslint/naming-convention": [
        "error",
        {
          format: ["camelCase"],
          leadingUnderscore: "allow",
          selector: "default",
          trailingUnderscore: "allow",
        },
        { format: ["camelCase", "PascalCase"], selector: "import" },
        {
          format: ["camelCase", "UPPER_CASE", "PascalCase"],
          leadingUnderscore: "allow",
          selector: "variable",
          trailingUnderscore: "allow",
        },
        { format: ["PascalCase"], selector: "typeLike" },
        {
          format: null,
          modifiers: ["requiresQuotes"],
          selector: "objectLiteralProperty",
        },
      ],

      /*
       * Off. Incompatible with React, Redux Toolkit, and the DOM.
       * The types of React props, Redux state drafts, and DOM objects are
       * not read-only, so a function that takes one cannot obey this rule.
       */
      "@typescript-eslint/prefer-readonly-parameter-types": "off",

      /*
       * Off. Incompatible with Vite.
       * The rule demands webpack chunk name comments. Vite ignores them.
       */
      "import-x/dynamic-import-chunkname": "off",

      /*
       * Off. Incompatible with React, React Router, and shadcn/ui.
       * React supplies `createRoot` only in `react-dom/client`.
       * React Router supplies `RouterProvider` in `react-router/dom`.
       * shadcn/ui puts each component in a file below `components/ui`.
       */
      "import-x/no-internal-modules": "off",

      // Off. Contradicts import-x/no-default-export.
      "import-x/no-named-export": "off",

      // Off. Incompatible with shadcn/ui. Each component in `components/ui` imports from `lib` with the `@/` alias.
      "import-x/no-relative-parent-imports": "off",

      /*
       * Options changed. The default is incompatible with Vite.
       * In Vite, an import without a name is the method to load a CSS file.
       */
      "import-x/no-unassigned-import": ["error", { allow: ["**/*.css"] }],

      /*
       * Off. Incompatible with ESLint 10.
       * The rule uses an API that ESLint 10 does not have. In ESLint 10, the
       * rule does no check and prints a warning on each run.
       */
      "import-x/no-unused-modules": "off",

      // Off. Contradicts import-x/no-default-export.
      "import-x/prefer-default-export": "off",

      /*
       * Options changed. The default contradicts
       * @typescript-eslint/consistent-type-imports and
       * import-x/consistent-type-specifier-style. Those rules make a separate
       * `import type` statement necessary.
       */
      "no-duplicate-imports": ["error", { allowSeparateTypeImports: true }],

      /*
       * Options changed. The default contradicts sort-vars and
       * @typescript-eslint/no-use-before-define together.
       * The default demands one statement for all variables of a scope.
       * sort-vars demands alphabetical sequence in that statement.
       * Then a variable cannot always be declared before its use.
       */
      "one-var": ["error", "never"],

      /*
       * Off. Incompatible with shadcn/ui and Tailwind CSS.
       * shadcn/ui gives the styles to a component in the `className` prop.
       */
      "react/forbid-component-props": "off",

      /*
       * Options changed. The default contradicts func-style.
       * The default demands a function declaration for each component.
       * func-style demands a function expression.
       */
      "react/function-component-definition": [
        "error",
        {
          namedComponents: "arrow-function",
          unnamedComponents: "arrow-function",
        },
      ],

      /*
       * Options changed. The default is incompatible with TypeScript.
       * The default permits JSX only in `.jsx` files.
       */
      "react/jsx-filename-extension": ["error", { extensions: [".tsx"] }],

      /*
       * Off. Contradicts react/jsx-curly-brace-presence.
       * This rule demands braces around a text child.
       * react/jsx-curly-brace-presence does not permit those braces.
       */
      "react/jsx-no-literals": "off",

      /*
       * Off. Incompatible with shadcn/ui.
       * Each shadcn/ui component gives all its other props to the Base UI
       * part that it wraps. Only a spread can do that.
       */
      "react/jsx-props-no-spreading": "off",

      /*
       * Off. Incompatible with React 19 and TypeScript.
       * React 19 does not examine `propTypes`. TypeScript examines the props.
       */
      "react/prop-types": "off",

      /*
       * Off. Incompatible with the JSX transform of React 19 and Vite.
       * The transform imports the JSX functions automatically.
       */
      "react/react-in-jsx-scope": "off",

      /*
       * Off. Incompatible with React 19.
       * React 19 ignores `defaultProps` on a function component.
       */
      "react/require-default-props": "off",

      /*
       * Options changed. The default contradicts import-x/order.
       * import-x/order controls the sequence of the import statements.
       * This rule continues to sort the names in each import statement.
       */
      "sort-imports": ["error", { ignoreDeclarationSort: true }],
    },
    settings: {
      "import-x/resolver-next": [createTypeScriptImportResolver()],
      react: { version: "detect" },
    },
  },
  {
    files: ["*.config.ts"],
    rules: {
      /*
       * Off for the configuration files only. Incompatible with Vite and
       * ESLint. Each tool reads its configuration from the default export.
       */
      "import-x/no-default-export": "off",
    },
  },
  {
    files: ["eslint.config.ts"],
    rules: {
      // Options changed. See the comment at `maxImportsInLintConfig`.
      "import-x/max-dependencies": ["error", { max: maxImportsInLintConfig }],
    },
  },
  /*
   * Off: each rule in the eslint-config-prettier rule set.
   * Each one contradicts Prettier.
   */
  prettier,
  {
    /*
     * The eslint-config-prettier rule set also turns off two rules that
     * contradict Prettier only with some options. This block turns them on again with
     * options that agree with Prettier.
     */
    rules: {
      curly: ["error", "all"],
      "no-unexpected-multiline": "error",
    },
  },
);

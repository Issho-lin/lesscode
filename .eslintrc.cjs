/*
 * @Author: linqibin
 * @Date: 2022-11-07 15:23:37
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-10 17:11:11
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
module.exports = {
    parser: 'vue-eslint-parser',
    parserOptions: {
        parser: '@typescript-eslint/parser',
        ecmaVersion: 2020,
        sourceType: 'module',
        ecmaFeatures: {
            jsx: true
        }
    },
    extends: [
        'plugin:vue/vue3-recommended',
        'plugin:@typescript-eslint/recommended',
        // 'plugin:prettier/recommended'
    ],
    rules: {
        'quotes': ['error', 'single'],
        'semi': ['error', 'never'],
        'no-multi-spaces': ['error'],
        'keyword-spacing': ['error', { before: true }],
        'key-spacing': ['error', { afterColon: true }],
        'comma-spacing': ['error', { before: false, after: true }],
        'arrow-spacing': ['error', { before: true, after: true }],
        'block-spacing': ['error'],
        'object-curly-spacing': ['error', 'always'],
        'space-infix-ops': ['error'],
        'space-before-blocks': ['error'],
        'global-require': 0,
        'eqeqeq': ['error', 'always'],
        'no-spaced-func': ['error'],
        'no-empty': ['error', { allowEmptyCatch: true }],
        'use-isnan': ['error'],
        'default-case': ['error'],
        'no-empty-function': ['error'],
        'no-eval': ['error'],
        'no-fallthrough': ['error'],
        'no-global-assign': ['error'],
        'prefer-promise-reject-errors': ['error'],
        'radix': ['error'],
        'require-await': ['error'],
        'brace-style': ['error'],
        'jsx-quotes': ['error'],
        'max-depth': ['error', 4],
        'max-nested-callbacks': ['error', 4],
        'vue/max-attributes-per-line': 'off',
        'vue/multi-word-component-names': 'off',
        'vue/html-indent': 'off',
        'vue/first-attribute-linebreak': 'off',
        'vue/singleline-html-element-content-newline': 'off',
        'vue/html-closing-bracket-newline': 'off',
        '@typescript-eslint/no-explicit-any': 'off',
        'vue/attributes-order': 'off',
        'vue/no-v-html': 'off'
    }
}
# AI Development Rules

This document outlines the coding standards and rules for AI coding assistants working on the Money Management project. Please reference these rules before modifying or creating code.

## Frontend Rules (Angular)
1. **Separation of Concerns**: Templates and styles should *never* be kept inline inside the `.ts` file. Always extract them into separate `.html` and `.css`/`.scss` files. Utilize `templateUrl` and `styleUrl` to reference them.
2. **Modern Control Flow**: Do NOT use legacy structural directives (`*ngIf`, `*ngFor`, `*ngSwitch`, etc.). Always use the Angular 17+ built-in block control flow syntax (`@if`, `@for`, `@switch`, `@empty`).
3. **Standalone Components**: Always create and use standalone components.
4. **No Unused Imports**: Ensure imports like `NgIf` or `NgFor` are removed from the imports array of components when switching to built-in control flow.

## Backend Rules (Go/Node)
1. *(Reserved for future backend guidelines - add rules here as the backend architecture evolves)*

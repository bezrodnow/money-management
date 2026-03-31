# AI Development Rules

This document outlines the coding standards and rules for AI coding assistants working on the Money Management project. Please reference these rules before modifying or creating code.

## Frontend Rules (Angular)
1. **Separation of Concerns**: Templates and styles should *never* be kept inline inside the `.ts` file. Always extract them into separate `.html` and `.css`/`.scss` files. Utilize `templateUrl` and `styleUrl` to reference them.
2. **Modern Control Flow**: Do NOT use legacy structural directives (`*ngIf`, `*ngFor`, `*ngSwitch`, etc.). Always use the Angular 17+ built-in block control flow syntax (`@if`, `@for`, `@switch`, `@empty`).
3. **Standalone Components**: Always create and use standalone components.
4. **No Unused Imports**: Ensure imports like `NgIf` or `NgFor` are removed from the imports array of components when switching to built-in control flow.
5. **No Browser Dialogs**: Never use browser dialogs (`alert`, `confirm`, `prompt`) for user interaction. Always use self-created UI dialogs (like `ModalComponent`).

## Backend Rules (Python/FastAPI)
1. **Framework & Tech Stack Consistency**: Strict adherence to **FastAPI**, **SQLAlchemy (V2 syntax)**, and **Pydantic (V2 syntax)**. Always use `model_dump()` instead of `dict()`, `model_validate()` instead of `parse_obj()`, and `from_attributes=True` instead of `orm_mode=True`.
2. **Strict Layer Separation**:
   - `models/`: Strictly for SQLAlchemy database models (`Base`, `Column`, `ForeignKey`).
   - `schemas/`: Strictly for Pydantic models handling request/response validation. Never leak SQLAlchemy objects directly to clients without schema validation.
   - `crud/`: All database interactions must be encapsulated here, inheriting from `CRUDBase`. API endpoints should never perform raw DB queries.
   - `api/`: API routers should only handle HTTP logic, dependency injection, and call the appropriate `crud` functions.
3. **Dependency Injection**: Always use FastAPI's `Depends` for database sessions (`get_db`) and authentication (`get_current_user`).
4. **Database Migrations**: NEVER run Alembic commands. At this early stage of development, the database will be erased and recreated completely when models change.
5. **Running CLI Commands / Testing**: When executing commands inside docker containers non-interactively (e.g., checking syntax with `python -m compileall app/` or running tests), ALWAYS use the `-T` flag with `docker compose exec` (e.g., `docker compose exec -T backend ...`). Otherwise, the execution will hang indefinitely waiting for a TTY.
6. **Type Hinting**: Strict Python type hinting is required for all function arguments and return types to fully utilize FastAPI's validation and dependency injection.

# AGENTS.md — Fablefold

## Project Identity

Fablefold is a private, mobile-first digital story library.

Its primary purpose is providing an immersive reading experience for finished, AI-generated fictional stories.

This project is NOT an AI chatbot, roleplay application, or story-generation platform.

## Development Principles

1. Prioritize the reading experience over administrative functionality.
2. Follow the requirements documented in `docs/PRD.md`.
3. Mobile-first development is mandatory.
4. Keep the architecture simple and modular.
5. Use TypeScript consistently.
6. Use Supabase as the persistent data source.
7. Never hardcode story content into application components.
8. Never expose private credentials or service-role keys.
9. Implement proper authentication and Row Level Security.
10. Avoid unnecessary dependencies and abstractions.

## Documentation

Maintain these documents:

- `docs/PRD.md`: Product requirements and scope.
- `docs/ARCHITECTURE.md`: Technical architecture and decisions.
- `docs/DATABASE.md`: Database schema and relationships.
- `docs/DESIGN_SYSTEM.md`: Visual identity and UI conventions.
- `CHANGELOG.md`: Meaningful project changes.
- `README.md`: Setup, configuration, and deployment instructions.

Update documentation when significant architectural or behavioral changes occur.

## UI / UX Guidelines

The application must feel like a personal digital library.

The immersive reader is the highest-priority component.

Pay particular attention to:
- Typography.
- Reading width.
- Paragraph spacing.
- Dialogue formatting.
- Reading progress.
- Mobile ergonomics.
- Theme customization.

Avoid generic dashboard aesthetics.

Do not sacrifice reading comfort for unnecessary visual decoration.

## Supabase Guidelines

- Use Supabase for persistent data.
- Use migrations for database schema changes.
- Enable RLS on exposed tables.
- Follow the actual authentication and ownership model.
- Never expose secret or service-role keys to the browser.
- Use server-side session validation where appropriate.
- Verify Supabase implementation details against current official documentation.

## Content Guidelines

Stories are stored as Markdown content in Supabase.

The application must support arbitrary story universes and character names.

Do not hardcode the Yuu Household or any other cast into the application architecture.

Narration, character dialogue, action descriptions, and scene headings should receive appropriate rendering treatments.

Treat story content as untrusted input and render it safely.

## Scope Control

Do not implement AI generation, agent orchestration, or interactive roleplay.

Those capabilities belong to a separate future production system.

Do not introduce features outside the PRD without a clear reason.

## Verification

Before considering work complete:

- Run relevant tests.
- Run TypeScript checks.
- Run linting.
- Run a production build.
- Verify database interactions.
- Test responsive layouts.
- Verify reading progress persistence.
- Check authentication and RLS behavior.

Do not claim a feature works without verifying it.

When uncertain about requirements, consult the PRD and existing documentation before making assumptions.

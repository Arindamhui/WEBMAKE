# Module Template

Copy this directory to `modules/{your-module-key}/` when implementing a new feature.

## Structure

```
modules/{moduleKey}/
├── manifest.json       # Must match database catalog entry
├── README.md
├── frontend/           # Next.js components (copied to apps/web)
├── backend/            # NestJS module (copied to apps/api)
├── database/           # Prisma migrations (merged at build)
├── tests/
└── config/
    └── default.config.json
```

## Build Engine Integration

When a client selects this module, the build engine:

1. Copies `frontend/` → `apps/web/src/modules/{moduleKey}/`
2. Copies `backend/` → `apps/api/src/modules/{moduleKey}/`
3. Merges `database/migrations/` into project schema
4. Registers routes from `manifest.json` → `routes`
5. Applies `config/default.config.json` as `ProjectModule.config`

## Checklist

- [ ] Add entry to `packages/database/src/feature-catalog/categories/`
- [ ] Run `npm run db:seed` in `packages/database`
- [ ] Implement frontend components
- [ ] Implement NestJS module (module, service, controller)
- [ ] Add Prisma migration
- [ ] Add unit and e2e tests
- [ ] Add screenshots to `screenshots/` and update manifest
- [ ] Configure demo URL for marketplace preview

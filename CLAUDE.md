# CMFI House Church - Development Guidelines

## Project Overview
House Church Register Management System for CMFI Zimbabwe.
Mobile-first PWA with desktop support.

## Tech Stack
- Next.js 14+ (App Router)
- TypeScript (strict mode)
- Tailwind CSS
- PostgreSQL
- PWA enabled

## Critical Principles

### 1. Problem Solving
- UNDERSTAND before acting
- RESEARCH via WebSearch/WebFetch - don't assume
- PLAN with multiple options
- IMPLEMENT cautiously
- VERIFY nothing broke

### 2. Code Safety
- NEVER overwrite working code without backup
- COMMIT after every significant change
- TEST related features after changes

### 3. Research First
- WebSearch for solutions before implementing
- Verify best practices are current
- Don't conceive solutions from scratch

### 4. Development Workflow
1. Understand the problem
2. Research solutions
3. Plan implementation
4. Backup files before changes
5. Implement cautiously
6. Test thoroughly
7. Verify existing features work
8. Commit with precise message

### 5. Quality Standards
- Clean, professional code
- No bloated libraries
- Standard, idiomatic approaches
- Comments explain WHY, not WHAT
- No fluff in code or comments

### 6. Module-by-Module
- Build one module at a time
- Each module fully working before next
- Fix issues one at a time

### 7. Git Workflow
- Commit after every significant change
- Messages: one line max, precise
- NO Claude attributions
- NO branding fluff
- Do NOT push (manual later)

### 8. Testing Protocol
- Test frequently during development
- Test after implementing
- Test related features for breakage

### 9. Production Awareness
- App will go into production
- Think about consequences
- Quality over speed

## Session Continuity

### SESSION-CONTEXT.md
- Line 1: Current task
- Line 2: Last completed task
- Line 3: Blockers/pending items
- Update at END of every session

### VPS-STATE.md
- Server details, deployed commit
- Update after deployments

## Database
- PostgreSQL on 46.202.251.30:5432
- Database: cmfi_housechurch (to be created)
- Clean schema design, proper indexes
- UUID primary keys

## UI/UX
- Mobile-first design
- CMFI Abide colors/branding
- PWA enabled
- Clean, intuitive interface

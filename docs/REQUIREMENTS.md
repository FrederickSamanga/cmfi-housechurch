# CMFI House Church Register - Requirements

## Purpose
Digital register for CMFI Zimbabwe house churches. Leaders manage member records.

## User Roles

| Role | Permissions |
|------|-------------|
| Admin | Full system access, manage all entities |
| Provincial Leader | Manage localities, house churches, leaders in province |
| Locality Leader | Manage house churches in locality |
| House Church Leader | Manage members in their house church |

## Core Entities

### House Church
- Assembly name (location identifier)
- Leaders (one or more names)
- Treasurers (one or more names)
- Date planted
- Locality reference

### Member
- Name and Surname
- Date of Birth
- Baptism status (Water / Holy Spirit / Both / None)
- Disciple Maker (who discipled them)
- Contact Number
- Physical Address
- ID Number
- House Church reference

### Supporting Entities
- Province
- Locality (belongs to Province)

## Functional Requirements

### Authentication
- Phone number + password login
- Role-based access control
- Session management

### House Church Management
- Create/edit/view house churches
- Assign leaders and treasurers
- Track date planted

### Member Management
- Add/edit/view members
- Search by name, phone, ID
- Filter by baptism status
- Export member list

### Reporting
- Member count per house church
- Baptism statistics
- Growth tracking (date joined)

## Non-Functional Requirements

### Performance
- Page load < 2 seconds
- Works on 3G networks
- Offline-capable (PWA)

### Security
- Password hashing (bcrypt)
- JWT authentication
- Input validation
- SQL injection prevention

### Compatibility
- Mobile-first responsive design
- iOS Safari, Chrome, Firefox
- Desktop browsers

### PWA Features
- Installable on home screen
- Offline access to viewed data
- Push notifications (future)

## Tech Stack
- Frontend: Next.js 14+, TypeScript, Tailwind CSS
- Database: PostgreSQL
- Auth: NextAuth.js or custom JWT
- Deployment: VPS with Docker

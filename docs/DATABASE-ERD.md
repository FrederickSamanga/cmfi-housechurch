# Database ERD - CMFI House Church Register

## Entity Relationship Diagram

```
┌─────────────────┐
│    provinces    │
├─────────────────┤
│ id (PK)         │
│ name            │
│ code            │
│ is_active       │
│ created_at      │
└────────┬────────┘
         │ 1
         │
         │ *
┌────────▼────────┐
│   localities    │
├─────────────────┤
│ id (PK)         │
│ province_id(FK) │
│ name            │
│ is_active       │
│ created_at      │
└────────┬────────┘
         │ 1
         │
         │ *
┌────────▼────────┐         ┌─────────────────┐
│  house_churches │         │      users      │
├─────────────────┤         ├─────────────────┤
│ id (PK)         │◄────────┤ id (PK)         │
│ locality_id(FK) │         │ phone_number    │
│ assembly_name   │         │ password        │
│ leaders         │         │ full_name       │
│ treasurers      │         │ role            │
│ date_planted    │         │ province_id(FK) │
│ meeting_day     │         │ locality_id(FK) │
│ meeting_time    │         │ house_church_id │
│ address         │         │ is_active       │
│ is_active       │         │ last_login      │
│ created_at      │         │ created_at      │
└────────┬────────┘         └─────────────────┘
         │ 1
         │
         │ *
┌────────▼────────┐
│     members     │
├─────────────────┤
│ id (PK)         │
│ house_church_id │
│ full_name       │
│ date_of_birth   │
│ baptism_water   │
│ baptism_spirit  │
│ disciple_maker  │
│ phone_number    │
│ physical_address│
│ id_number       │
│ date_joined     │
│ is_active       │
│ created_at      │
│ updated_at      │
└─────────────────┘
```

## Table Definitions

### provinces
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Primary key |
| name | VARCHAR(100) | NOT NULL, UNIQUE | Province name |
| code | VARCHAR(10) | UNIQUE | Short code (e.g., "HAR", "BUL") |
| is_active | BOOLEAN | DEFAULT TRUE | Soft delete flag |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |

### localities
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| province_id | UUID | FK → provinces.id, NOT NULL | Parent province |
| name | VARCHAR(150) | NOT NULL | Locality name |
| is_active | BOOLEAN | DEFAULT TRUE | Soft delete flag |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |
| | | UNIQUE(province_id, name) | No duplicate names per province |

### house_churches
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| locality_id | UUID | FK → localities.id, NOT NULL | Parent locality |
| assembly_name | VARCHAR(200) | NOT NULL | "Assembly at the..." |
| leaders | TEXT | | Leader names (comma-separated or JSON) |
| treasurers | TEXT | | Treasurer names |
| date_planted | DATE | | When house church was established |
| meeting_day | VARCHAR(20) | | Day of weekly meeting |
| meeting_time | TIME | | Time of meeting |
| address | TEXT | | Meeting location |
| is_active | BOOLEAN | DEFAULT TRUE | Soft delete flag |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() | Last update |

### members
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| house_church_id | UUID | FK → house_churches.id, NOT NULL | Parent house church |
| full_name | VARCHAR(200) | NOT NULL | Name and Surname |
| date_of_birth | DATE | | DOB for age calculation |
| baptism_water | BOOLEAN | DEFAULT FALSE | Water baptism status |
| baptism_spirit | BOOLEAN | DEFAULT FALSE | Holy Spirit baptism status |
| disciple_maker | VARCHAR(200) | | Name of person who discipled them |
| phone_number | VARCHAR(20) | | Contact number |
| physical_address | TEXT | | Residential address |
| id_number | VARCHAR(30) | UNIQUE | National ID number |
| date_joined | DATE | DEFAULT CURRENT_DATE | When joined house church |
| is_active | BOOLEAN | DEFAULT TRUE | Active membership |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Record creation |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() | Last update |

### users
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PK | Primary key |
| phone_number | VARCHAR(20) | NOT NULL, UNIQUE | Login identifier |
| password | VARCHAR(255) | NOT NULL | Hashed password |
| full_name | VARCHAR(200) | NOT NULL | Display name |
| role | VARCHAR(30) | NOT NULL, CHECK | admin/provincial/locality/house_church |
| province_id | UUID | FK → provinces.id | Assigned province (provincial leaders) |
| locality_id | UUID | FK → localities.id | Assigned locality (locality leaders) |
| house_church_id | UUID | FK → house_churches.id | Assigned HC (HC leaders) |
| is_active | BOOLEAN | DEFAULT TRUE | Account status |
| last_login | TIMESTAMPTZ | | Last login timestamp |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Account creation |

## Relationships

1. **Province → Localities**: One-to-Many
2. **Locality → House Churches**: One-to-Many
3. **House Church → Members**: One-to-Many
4. **User → Province/Locality/House Church**: Based on role

## Indexes

```sql
CREATE INDEX idx_localities_province ON localities(province_id);
CREATE INDEX idx_house_churches_locality ON house_churches(locality_id);
CREATE INDEX idx_members_house_church ON members(house_church_id);
CREATE INDEX idx_members_phone ON members(phone_number);
CREATE INDEX idx_members_id_number ON members(id_number);
CREATE INDEX idx_users_phone ON users(phone_number);
CREATE INDEX idx_users_role ON users(role);
```

## Notes

- **Leaders/Treasurers**: Stored as text for flexibility. Could be normalized to separate table if needed later.
- **Baptism**: Two boolean fields allow tracking Water, Spirit, Both, or None.
- **Soft deletes**: `is_active` flag preserves data integrity.
- **UUIDs**: Used for all primary keys for security and distribution.

# User Flow - CMFI House Church Register

## Authentication Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Launch    │────▶│   Login     │────▶│  Dashboard  │
│    App      │     │   Screen    │     │  (by role)  │
└─────────────┘     └─────────────┘     └─────────────┘
                          │
                          ▼
                    ┌─────────────┐
                    │  Forgot     │
                    │  Password   │
                    └─────────────┘
```

## Role-Based Dashboards

### Admin Dashboard
```
┌─────────────────────────────────────────────┐
│                 ADMIN HOME                   │
├─────────────────────────────────────────────┤
│  ┌─────────┐  ┌─────────┐  ┌─────────┐     │
│  │Provinces│  │Localities│  │  House  │     │
│  │   (4)   │  │   (12)   │  │Churches │     │
│  └────┬────┘  └────┬────┘  │  (45)   │     │
│       │            │       └────┬────┘     │
│       ▼            ▼            ▼          │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐     │
│  │  Users  │  │ Members │  │ Reports │     │
│  │   (8)   │  │  (320)  │  │         │     │
│  └─────────┘  └─────────┘  └─────────┘     │
└─────────────────────────────────────────────┘
```

### Provincial Leader Dashboard
```
┌─────────────────────────────────────────────┐
│            PROVINCIAL LEADER HOME            │
├─────────────────────────────────────────────┤
│  Province: Harare                           │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐     │
│  │Localities│  │  House  │  │ Members │     │
│  │   (5)   │  │Churches │  │  (150)  │     │
│  └─────────┘  │  (20)   │  └─────────┘     │
│               └─────────┘                   │
│  ┌─────────┐  ┌─────────┐                  │
│  │ Leaders │  │ Reports │                  │
│  │   (6)   │  │         │                  │
│  └─────────┘  └─────────┘                  │
└─────────────────────────────────────────────┘
```

### Locality Leader Dashboard
```
┌─────────────────────────────────────────────┐
│            LOCALITY LEADER HOME              │
├─────────────────────────────────────────────┤
│  Locality: Borrowdale                       │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐     │
│  │  House  │  │ Members │  │ Reports │     │
│  │Churches │  │   (45)  │  │         │     │
│  │   (4)   │  └─────────┘  └─────────┘     │
│  └─────────┘                                │
│  ┌─────────┐                               │
│  │  HC     │                               │
│  │ Leaders │                               │
│  └─────────┘                               │
└─────────────────────────────────────────────┘
```

### House Church Leader Dashboard
```
┌─────────────────────────────────────────────┐
│          HOUSE CHURCH LEADER HOME            │
├─────────────────────────────────────────────┤
│  Assembly at: 45 Ridgeway North             │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐     │
│  │ Members │  │   Add   │  │  Stats  │     │
│  │  (12)   │  │ Member  │  │         │     │
│  └────┬────┘  └────┬────┘  └─────────┘     │
│       │            │                        │
│       ▼            ▼                        │
│  ┌─────────────────────────────────────┐   │
│  │         MEMBER LIST                  │   │
│  │  • John Doe - 0771234567            │   │
│  │  • Jane Smith - 0772345678          │   │
│  │  • ...                              │   │
│  └─────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
```

## Core User Flows

### 1. House Church Leader - Add Member
```
Dashboard ──▶ Add Member ──▶ Fill Form ──▶ Save ──▶ Member List
                              │
                              ├── Full Name *
                              ├── Date of Birth
                              ├── Contact Number
                              ├── Physical Address
                              ├── ID Number
                              ├── Baptism (Water/Spirit)
                              └── Disciple Maker
```

### 2. House Church Leader - View/Edit Member
```
Member List ──▶ Tap Member ──▶ Member Detail ──▶ Edit ──▶ Save
                                    │
                                    ├── View all details
                                    ├── Call member
                                    └── Share contact
```

### 3. Locality Leader - Create House Church
```
Dashboard ──▶ House Churches ──▶ Add New ──▶ Fill Form ──▶ Save
                                               │
                                               ├── Assembly Name *
                                               ├── Leaders
                                               ├── Treasurers
                                               ├── Date Planted
                                               ├── Meeting Day
                                               ├── Meeting Time
                                               └── Address
```

### 4. Locality Leader - Assign HC Leader
```
House Churches ──▶ Select HC ──▶ Manage ──▶ Assign Leader
                                               │
                                               ├── Search existing user
                                               └── Create new leader account
```

### 5. Provincial Leader - Create Locality
```
Dashboard ──▶ Localities ──▶ Add New ──▶ Enter Name ──▶ Save
```

### 6. Admin - Create Province
```
Dashboard ──▶ Provinces ──▶ Add New ──▶ Enter Name/Code ──▶ Save
```

## Screen Inventory

### Authentication
| Screen | Description |
|--------|-------------|
| Login | Phone + password login |
| Forgot Password | Reset via SMS OTP |

### Common
| Screen | Description |
|--------|-------------|
| Dashboard | Role-specific home |
| Profile | View/edit own profile |
| Settings | App preferences |

### Member Management
| Screen | Description |
|--------|-------------|
| Member List | Searchable, filterable list |
| Member Detail | Full member information |
| Add/Edit Member | Form with all fields |

### House Church Management
| Screen | Description |
|--------|-------------|
| House Church List | List with stats |
| House Church Detail | Info + member count |
| Add/Edit House Church | Form |

### Admin Only
| Screen | Description |
|--------|-------------|
| Province List | Manage provinces |
| Locality List | All localities |
| User Management | Create/manage leaders |
| Reports | System-wide statistics |

## Mobile Navigation

```
┌─────────────────────────────────────────────┐
│                                             │
│              [Screen Content]               │
│                                             │
│                                             │
├─────────────────────────────────────────────┤
│  🏠      👥      ➕      📊      👤        │
│ Home   Members   Add   Reports  Profile    │
└─────────────────────────────────────────────┘
```

## Key Interactions

1. **Pull to refresh** - Update member lists
2. **Swipe actions** - Quick edit/delete on list items
3. **Search** - Real-time filtering on lists
4. **FAB (Floating Action Button)** - Quick add member
5. **Bottom sheet** - Filter options
6. **Toast notifications** - Success/error feedback

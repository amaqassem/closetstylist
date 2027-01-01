# API Reference - ClosetStylist

## Base URL: `https://closetstylist.yourdomain.com/api`

### Auth Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signin` | Sign in with credentials |
| GET | `/api/auth/verify` | Verify auth token |
| DELETE | `/api/auth/signout` | Sign out user |

### Upload & Processing
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload` | Upload image with classification |
| POST | `/api/remove-bg` | Remove background from image |
| POST | `/api/classify` | Classify clothing item |
| GET | `/api/items` | Get user's items |

### Outfit Generation
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/generate-outfit` | Generate outfit from items |
| POST | `/api/outfit/[id]/rate` | Rate an outfit |

### Weather
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/weather?city=Dubai` | Get weather data |

### Shares & Public Access
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/share/create` | Create public sharing link |
| POST | `/api/share/revoke` | Revoke a share |
| GET | `/api/shares/[token]` | Get outfit from share |

### User Account
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/profile` | Get user profile |
| POST | `/api/account/delete` | Delete account |

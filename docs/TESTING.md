# Testing Guide - ClosetStylist

## Local Development Setup

### 1. Prerequisites
- Node.js v20+
- pnpm v12.31.0
- Ollama running locally (with qwen3.5:4b)
- Supabase project configured
- Browser (Chrome/Edge/Firefox)

### 2. Environment Setup
Create `.env.local` with:
```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_...
SUPABASE_SERVICE_ROLE_KEY=sb_secret_...
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=qwen3.5:4b
```

### 3. Development Commands
```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Production build
pnpm build

# Run lint
pnpm lint

# Type check
pnpm type-check
```

### 4. Test Scenarios

#### Upload & Classification
1. Navigate to `/upload`
2. Drag & drop an image (shirt, pants, or shoes)
3. Verify classification result appears
4. Check background removal if configured

#### Wardrobe Features
1. Go to `/wardrobe`
2. Test filter by type (top/bottom/shoes/dress)
3. Filter by color selection
4. Save a link with filters applied

#### Outfit Generation
1. Visit `/style-me`
2. Select occasion (e.g., Formal)
3. Select weather (e.g., Mild)
4. Click "Generate Outfit"
5. Verify results appear

#### Public Sharing
1. Create an outfit
2. Generate a share link
3. Open share URL in new tab
4. Test download feature

#### Settings & Account
1. Go to `/settings`
2. Change language preference
3. Enable/disable location access
4. Verify city is saved
5. (Optional) Test account deletion

### 5. API Testing
Use curl or Postman:
```bash
curl -X POST https://closetstylist.yourdomain.com/api/upload \
  -F "image=@test-image.jpg" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 6. Common Issues
| Issue | Solution |
|-------|----------|
| Image upload fails | Check browser permissions, CORS settings |
| AI classification errors | Ensure Ollama is running |
| Weather shows default | Verify geolocation or manual city input |
| Share link broken | Check token expiration (30 days) |

## Browser Testing Checklist
- [ ] Chrome: Upload & classify works
- [ ] Safari: Image processing smooth
- [ ] Firefox: Mobile responsive design
- [ ] Edge: Auth flows complete

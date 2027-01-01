# Database Migration Instructions

## 1. Run the SQL Script
Open Supabase SQL Editor and run `supabase/migrations/001_init.sql`

## 2. Create RLS Policies

### Profiles Table:
```sql
CREATE POLICY "Enable auth.users"
ON profiles FOR ALL TO auth.users
USING (
    auth.jwt() @> '{scope: ["profile"]}'
);

CREATE POLICY "Users can update own profile"
ON profiles FOR UPDATE ON auth.users AS SELECT
TO authenticated USING (
    auth.uid() = id
);
```

### Items Table:
```sql
CREATE POLICY "Enable read access for public"
ON items FOR SELECT
TO public USING (is_public);

CREATE POLICY "Users can manage own items"
ON items FOR ALL TO authenticated USING (
    uid = user_id
);
```

### Outfits Table:
```sql
CREATE POLICY "Enable read access for public"
ON outfits FOR SELECT
TO public;

CREATE POLICY "Users can manage own outfits"
ON outfits FOR ALL TO authenticated USING (
    uid = user_id
);
```

### Shares Table:
```sql
CREATE POLICY "Enable public share access"
ON shares FOR SELECT
TO authenticated USING (is_active);

CREATE POLICY "Users can manage own shares"
ON shares FOR ALL TO authenticated USING (
    uid = user_id
);
```

## 3. Storage Policies

Create a bucket in Supabase Storage named `closetstylist-items` with:
- Public access enabled
- Policy: Users with same storage key can write, delete, and update their own files.

# Supabase Database Setup

To set up the database for Temple Sanathan, you need to create the following table in your Supabase project:

## Email Subscriptions Table

```sql
CREATE TABLE email_subscriptions (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE email_subscriptions ENABLE ROW LEVEL SECURITY;

-- Create policy to allow insertions (for subscriptions)
CREATE POLICY "Allow email subscriptions" ON email_subscriptions
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

-- Create policy to allow users to see their own subscriptions
CREATE POLICY "Users can view own subscriptions" ON email_subscriptions
  FOR SELECT TO authenticated
  USING (email = auth.email());
```

## User Profiles Table (Optional Enhancement)

```sql
CREATE TABLE user_profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  preferences JSONB DEFAULT '{}'::jsonb
);

-- Enable Row Level Security
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Create policy for users to manage their own profiles
CREATE POLICY "Users can view own profile" ON user_profiles
  FOR SELECT TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON user_profiles
  FOR UPDATE TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON user_profiles
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = id);
```

## Instructions

1. Open your Supabase project dashboard
2. Go to the SQL Editor
3. Run the above SQL commands
4. Verify the tables are created in the Table Editor

The authentication is handled automatically by Supabase Auth, no additional setup required.
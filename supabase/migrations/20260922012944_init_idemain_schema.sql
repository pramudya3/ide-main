-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  is_pro BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- 2. Payments Table
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  order_id TEXT UNIQUE NOT NULL,
  gross_amount NUMERIC NOT NULL,
  payment_type TEXT NOT NULL,
  transaction_status TEXT NOT NULL,
  settlement_time TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read own payments" ON public.payments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own payments" ON public.payments FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 3. Children Profiles Table (Progress Sync)
CREATE TABLE IF NOT EXISTS public.children (
  id TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  bucket TEXT NOT NULL,
  birth_date TEXT,
  default_duration TEXT,
  items TEXT[] DEFAULT '{}',
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (id, user_id)
);

ALTER TABLE public.children ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read own children" ON public.children FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can write own children" ON public.children FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 4. Play History Table (Progress Sync)
CREATE TABLE IF NOT EXISTS public.play_history (
  id TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  child_id TEXT NOT NULL,
  activity_id TEXT NOT NULL,
  played_at TIMESTAMPTZ NOT NULL,
  stars INT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (id, user_id)
);

ALTER TABLE public.play_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read own play history" ON public.play_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can write own play history" ON public.play_history FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

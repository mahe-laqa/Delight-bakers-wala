import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://clgavcflvucqrkydztri.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNsZ2F2Y2ZsdnVjcXJreWR6dHJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyNjE4NjcsImV4cCI6MjA5MzgzNzg2N30.18Jsz6loLqLADd_ccI7q5I8x7PJwuNcaYATmAWgaysY'
const supabase = createClient(supabaseUrl, supabaseKey)

async function createTable() {
  const { data, error } = await supabase.rpc('exec_sql', {
    sql: `CREATE TABLE IF NOT EXISTS orders (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      whatsapp TEXT NOT NULL,
      address TEXT NOT NULL,
      delivery_date DATE NOT NULL,
      delivery_slot TEXT NOT NULL,
      notes TEXT,
      items JSONB NOT NULL,
      total_amount NUMERIC NOT NULL,
      status TEXT DEFAULT 'pending' NOT NULL
    );`
  })

  if (error) console.error('Error creating table:', error)
  else console.log('Table created or already exists:', data)
}

createTable()

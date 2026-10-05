import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl !== "https://your-project.supabase.co" &&
    !supabaseUrl.includes("your-project")
);

// Fallback mock query builder when Supabase credentials are not yet configured
class MockSupabaseQueryBuilder {
  private tableName: string;
  constructor(table: string) {
    this.tableName = table;
  }
  select(..._args: any[]) {
    return this;
  }
  insert(..._args: any[]) {
    return this;
  }
  update(..._args: any[]) {
    return this;
  }
  delete(..._args: any[]) {
    return this;
  }
  eq(..._args: any[]) {
    return this;
  }
  neq(..._args: any[]) {
    return this;
  }
  gt(..._args: any[]) {
    return this;
  }
  lt(..._args: any[]) {
    return this;
  }
  order(..._args: any[]) {
    return this;
  }
  limit(..._args: any[]) {
    return this;
  }
  range(..._args: any[]) {
    return this;
  }
  single() {
    return Promise.resolve({ data: null, error: null });
  }
  maybeSingle() {
    return Promise.resolve({ data: null, error: null });
  }
  then(resolve: any, reject?: any) {
    return Promise.resolve({ data: [], error: null }).then(resolve, reject);
  }
}

const mockSupabase = {
  from: (table: string) => new MockSupabaseQueryBuilder(table),
  auth: {
    getUser: async () => ({ data: { user: null }, error: null }),
    getSession: async () => ({ data: { session: null }, error: null }),
    signInWithPassword: async () => ({
      data: { user: null, session: null },
      error: null,
    }),
    signUp: async () => ({
      data: { user: null, session: null },
      error: null,
    }),
    signOut: async () => ({ error: null }),
    onAuthStateChange: () => ({
      data: {
        subscription: {
          unsubscribe: () => {},
        },
      },
    }),
  },
  storage: {
    from: (_bucket: string) => ({
      upload: async () => ({ data: null, error: null }),
      getPublicUrl: () => ({ data: { publicUrl: "" } }),
    }),
  },
};

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : (mockSupabase as any);

export default supabase;

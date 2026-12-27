import { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  async function loadProfile(userId) {
    if (!supabase || !userId) {
      setProfile(null);
      return null;
    }
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (!error && data) {
      setProfile(data);
      return data;
    }
    return null;
  }

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        loadProfile(currentUser.id).finally(() => setLoading(false));
      } else {
        setLoading(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        loadProfile(currentUser.id);
      } else {
        setProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function signIn({ email, password }) {
    if (!isSupabaseConfigured || !supabase) {
      // Demo mode sign-in
      const demoRole = email.toLowerCase().includes('admin') ? 'admin' : 'member';
      const demoUser = { id: 'demo-user', email };
      setUser(demoUser);
      setProfile({
        id: 'demo-user',
        email,
        full_name: demoRole === 'admin' ? 'Demo Admin' : 'Demo Brother',
        lodge_name: "St. John's Lodge No. 1",
        role: demoRole,
      });
      return { user: demoUser, demo: true };
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    if (data.user) {
      await loadProfile(data.user.id);
    }
    return data;
  }

  async function signUp({ email, password, fullName, lodgeName }) {
    if (!isSupabaseConfigured || !supabase) {
      const demoUser = { id: 'demo-user', email };
      setUser(demoUser);
      setProfile({
        id: 'demo-user',
        email,
        full_name: fullName,
        lodge_name: lodgeName,
        role: 'member',
      });
      return { user: demoUser, demo: true };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          lodge_name: lodgeName,
        },
      },
    });
    if (error) throw error;
    return data;
  }

  async function signOut() {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setProfile(null);
  }

  const isAdmin = profile?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        isAdmin,
        signIn,
        signUp,
        signOut,
        refreshProfile: () => (user ? loadProfile(user.id) : null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

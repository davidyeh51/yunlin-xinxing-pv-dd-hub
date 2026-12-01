/**
 * GitHub Pages ✕ Supabase 安全整合模組
 * 強制安全守則：僅使用公開 SUPABASE_URL 與 Publishable/Anon Key；絕不含 service_role key！
 * 後端所有資料表（yl_pv_dd_*）均已啟用 PostgreSQL RLS，僅限通過 Auth 登入的團隊成員讀寫。
 */
(function () {
  const SUPABASE_URL = window.ENV_SUPABASE_URL || localStorage.getItem('YL_SB_URL') || 'https://cowljafosekwvxithwjd.supabase.co';
  const SUPABASE_ANON_KEY = window.ENV_SUPABASE_ANON_KEY || localStorage.getItem('YL_SB_ANON_KEY') || 'sb_publishable_YP57cbbDJSP7-PvBgtKivA_25uDcp5n';

  let client = null;
  if (window.supabase && typeof window.supabase.createClient === 'function') {
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }

  window.YL_SB = {
    url: SUPABASE_URL,
    client,
    user: null,

    async getUser() {
      if (!client) return null;
      const { data, error } = await client.auth.getUser();
      if (error) return null;
      this.user = data?.user || null;
      return this.user;
    },

    async signIn(email, password) {
      if (!client) throw new Error('Supabase SDK 尚未載入');
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw error;
      this.user = data.user;
      return data.user;
    },

    async signUp(email, password) {
      if (!client) throw new Error('Supabase SDK 尚未載入');
      const { data, error } = await client.auth.signUp({ email, password });
      if (error) throw error;
      return data;
    },

    async signOut() {
      if (!client) return;
      await client.auth.signOut();
      this.user = null;
    },

    onAuthChange(cb) {
      if (!client) return;
      client.auth.onAuthStateChange((_event, session) => {
        this.user = session?.user || null;
        cb(this.user);
      });
    },

    async loadAll() {
      if (!client || !this.user) return null;
      const [g, a, m, n] = await Promise.all([
        client.from('yl_pv_dd_gates').select('*').order('code', { ascending: true }),
        client.from('yl_pv_dd_actions').select('*').order('due_date', { ascending: true }),
        client.from('yl_pv_dd_meetings').select('*').order('meeting_date', { ascending: true }),
        client.from('yl_pv_dd_notes').select('*').order('created_at', { ascending: false })
      ]);
      if (g.error || a.error || m.error || n.error) {
        console.warn('Supabase load error:', g.error || a.error || m.error || n.error);
        return null;
      }
      return {
        gates: g.data || [],
        actions: a.data || [],
        meetings: m.data || [],
        notes: n.data || []
      };
    },

    async updateGate(code, patch) {
      if (!client || !this.user) throw new Error('請先登入團隊帳號以同步雲端資料庫');
      const { data, error } = await client
        .from('yl_pv_dd_gates')
        .update({ ...patch, updated_by: this.user.id, updated_at: new Date().toISOString() })
        .eq('code', code)
        .select()
        .single();
      if (error) throw error;
      return data;
    },

    async updateAction(code, patch) {
      if (!client || !this.user) throw new Error('請先登入團隊帳號以同步雲端資料庫');
      const { data, error } = await client
        .from('yl_pv_dd_actions')
        .update({ ...patch, updated_at: new Date().toISOString() })
        .eq('code', code)
        .select()
        .single();
      if (error) throw error;
      return data;
    },

    async insertAction(item) {
      if (!client || !this.user) throw new Error('請先登入團隊帳號以新增行動方案');
      const { data, error } = await client
        .from('yl_pv_dd_actions')
        .insert([{ ...item, created_by: this.user.id }])
        .select()
        .single();
      if (error) throw error;
      return data;
    },

    async insertMeeting(item) {
      if (!client || !this.user) throw new Error('請先登入團隊帳號以擴充會議簡報');
      const { data, error } = await client
        .from('yl_pv_dd_meetings')
        .insert([{ ...item, created_by: this.user.id }])
        .select()
        .single();
      if (error) throw error;
      return data;
    },

    async insertNote(item) {
      if (!client || !this.user) throw new Error('請先登入團隊帳號以發布團隊紀要');
      const { data, error } = await client
        .from('yl_pv_dd_notes')
        .insert([{ ...item, created_by: this.user.id }])
        .select()
        .single();
      if (error) throw error;
      return data;
    },

    async deleteNote(id) {
      if (!client || !this.user) throw new Error('請先登入團隊帳號');
      const { error } = await client.from('yl_pv_dd_notes').delete().eq('id', id);
      if (error) throw error;
    }
  };
})();

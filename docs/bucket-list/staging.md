# Bucket list staging

The development Supabase project stores account lists. The existing site catalog
configuration still supplies public Experience data.

1. Apply SCHEMA.sql to the development Supabase project.
2. Configure Google on that project and allow the exact staging site's
   /bucket-list redirect URL in Supabase Auth.
3. Set NEXT_PUBLIC_CTG_BUCKET_LIST_SYNC=1 in the staging environment. Set
   NEXT_PUBLIC_CTG_BUCKET_LIST_SUPABASE_URL and
   NEXT_PUBLIC_CTG_BUCKET_LIST_SUPABASE_KEY together to the development project
   URL and publishable key. Keep the site's catalog credentials as configured.
4. Sign in after saving a guest bookmark and a completed Experience with a
   private note. Open the list in a second browser after signing in there.
   Edit on one device and refocus the other. Open a shared link signed out.
5. Test two distinct Google accounts and confirm that neither account sees the
   other's items. Test two different memories for the same Experience and
   confirm the account copy remains intact and the guest copy is available
   after sign-out.

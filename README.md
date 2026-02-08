
## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

3. Project Structure
/src
 ├── components/        # Reusable UI components (Button, VideoCard, etc.)
 ├── hooks/             # Custom hooks (useUpload, useVideoPlayer ,Supabase client + helper utilities)
 ├── constants/         # Colors, theme config, spacing
 ├── types/             # TypeScript definitions
 └── app/               # Expo Router routes (if using Expo Router)

 4. Upload Flow (Expo + Supabase)
   - User picks a Image using Expo’s media picker (expo-image-picker).
   - Convert the file to a form data
   - Upload to Supabase Storage
   - Generate public/signed URL.
   - Insert a row in the posts table with:
     · user_id
     · media_url
     · media_type
     · created_at
   - Refresh the post list.

5. Security (RLS + Expo Safe Keys)
   - Supabase Row Level Security enabled.
   - Only authenticated users can insert posts
   - Bucket is public for demo, but for production

6. Error Handling
   - All Supabase calls wrapped in try/catch.
   - Upload button disabled while uploading.
   - Show an alert with the error message when a failure occurs.

      
 
-- Create storage bucket for STEP/CAD files
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'cad-files', 
  'cad-files', 
  false, 
  52428800, -- 50 MB limit
  ARRAY['application/step', 'application/stp', 'model/step', 'application/octet-stream']
);

-- Allow authenticated users to upload their own files
CREATE POLICY "Users can upload CAD files"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'cad-files' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow authenticated users to view their own files
CREATE POLICY "Users can view their own CAD files"
ON storage.objects
FOR SELECT
TO authenticated
USING (bucket_id = 'cad-files' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow authenticated users to delete their own files
CREATE POLICY "Users can delete their own CAD files"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'cad-files' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow anonymous uploads for demo purposes (can be restricted later)
CREATE POLICY "Allow anonymous uploads for demo"
ON storage.objects
FOR INSERT
TO anon
WITH CHECK (bucket_id = 'cad-files');

-- Allow anonymous to view demo files
CREATE POLICY "Allow anonymous to view demo files"
ON storage.objects
FOR SELECT
TO anon
USING (bucket_id = 'cad-files');

-- Create a table to track uploaded files and their processing status
CREATE TABLE public.cad_files (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  filename TEXT NOT NULL,
  original_name TEXT NOT NULL,
  file_size BIGINT NOT NULL,
  file_path TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'uploaded' CHECK (status IN ('uploaded', 'processing', 'processed', 'error')),
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.cad_files ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert files (for demo - can restrict to auth users later)
CREATE POLICY "Anyone can insert cad files"
ON public.cad_files
FOR INSERT
WITH CHECK (true);

-- Allow anyone to view files
CREATE POLICY "Anyone can view cad files"
ON public.cad_files
FOR SELECT
USING (true);

-- Allow anyone to update files
CREATE POLICY "Anyone can update cad files"
ON public.cad_files
FOR UPDATE
USING (true);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION public.update_cad_files_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_cad_files_updated_at
BEFORE UPDATE ON public.cad_files
FOR EACH ROW
EXECUTE FUNCTION public.update_cad_files_updated_at();
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

async function extractTextFromFile(fileBuffer: ArrayBuffer, fileName: string): Promise<string> {
  const extension = fileName.split('.').pop()?.toLowerCase();
  
  if (extension === 'txt') {
    return new TextDecoder().decode(fileBuffer);
  }
  
  if (extension === 'pdf') {
    const text = new TextDecoder('utf-8', { fatal: false }).decode(fileBuffer);
    const textMatches = text.match(/\((.*?)\)/g) || [];
    const extractedText = textMatches
      .map(match => match.slice(1, -1))
      .filter(t => t.length > 2 && /[a-zA-Z]/.test(t))
      .join(' ');
    
    if (extractedText.length < 100) {
      const bytes = new Uint8Array(fileBuffer);
      let result = '';
      let currentWord = '';
      for (const byte of bytes) {
        if (byte >= 32 && byte <= 126) {
          currentWord += String.fromCharCode(byte);
        } else if (currentWord.length > 0) {
          if (currentWord.length > 2 && /[a-zA-Z]{2,}/.test(currentWord)) {
            result += currentWord + ' ';
          }
          currentWord = '';
        }
      }
      return result.trim() || 'Could not extract text from PDF. Please paste your resume text manually.';
    }
    return extractedText;
  }
  
  if (extension === 'doc' || extension === 'docx') {
    const text = new TextDecoder('utf-8', { fatal: false }).decode(fileBuffer);
    const textMatches = text.match(/<w:t[^>]*>([^<]+)<\/w:t>/g) || [];
    if (textMatches.length > 0) {
      return textMatches
        .map(match => match.replace(/<[^>]+>/g, ''))
        .join(' ')
        .trim();
    }
    
    const bytes = new Uint8Array(fileBuffer);
    let result = '';
    let currentWord = '';
    for (const byte of bytes) {
      if (byte >= 32 && byte <= 126) {
        currentWord += String.fromCharCode(byte);
      } else if (currentWord.length > 0) {
        if (currentWord.length > 2 && /[a-zA-Z]{2,}/.test(currentWord)) {
          result += currentWord + ' ';
        }
        currentWord = '';
      }
    }
    return result.trim() || 'Could not extract text from document. Please paste your resume text manually.';
  }
  
  return 'Unsupported file format. Please upload a PDF, DOC, DOCX, or TXT file.';
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Auth check
    const authHeader = req.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return new Response(JSON.stringify({ error: 'Authentication required' }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader } } }
    );

    const token = authHeader.replace('Bearer ', '');
    const { data: claimsData, error: claimsError } = await supabase.auth.getClaims(token);
    if (claimsError || !claimsData?.claims) {
      return new Response(JSON.stringify({ error: 'Invalid session' }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const formData = await req.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return new Response(
        JSON.stringify({ error: 'No file provided' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // File size limit: 10MB
    if (file.size > 10 * 1024 * 1024) {
      return new Response(
        JSON.stringify({ error: 'File too large. Maximum size is 10MB.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const extension = file.name.split('.').pop()?.toLowerCase();
    const allowedExtensions = ['pdf', 'doc', 'docx', 'txt'];
    
    if (!allowedExtensions.includes(extension || '')) {
      return new Response(
        JSON.stringify({ error: 'Invalid file type. Please upload PDF, DOC, DOCX, or TXT files.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const extractedText = await extractTextFromFile(arrayBuffer, file.name);

    return new Response(
      JSON.stringify({ text: extractedText, fileName: file.name }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Parse resume error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to parse file. Please try again.' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

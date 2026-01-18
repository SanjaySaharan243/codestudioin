import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Simple text extraction for different file types
async function extractTextFromFile(fileBuffer: ArrayBuffer, fileName: string): Promise<string> {
  const extension = fileName.split('.').pop()?.toLowerCase();
  
  if (extension === 'txt') {
    return new TextDecoder().decode(fileBuffer);
  }
  
  if (extension === 'pdf') {
    // For PDF, we'll use a simple approach - extract readable text
    const text = new TextDecoder('utf-8', { fatal: false }).decode(fileBuffer);
    // Extract text between stream markers and clean it
    const textMatches = text.match(/\((.*?)\)/g) || [];
    const extractedText = textMatches
      .map(match => match.slice(1, -1))
      .filter(t => t.length > 2 && /[a-zA-Z]/.test(t))
      .join(' ');
    
    if (extractedText.length < 100) {
      // If extraction failed, try to get any readable ASCII text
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
    // For DOC/DOCX, extract XML content
    const text = new TextDecoder('utf-8', { fatal: false }).decode(fileBuffer);
    
    // Try to find text content in DOCX XML structure
    const textMatches = text.match(/<w:t[^>]*>([^<]+)<\/w:t>/g) || [];
    if (textMatches.length > 0) {
      return textMatches
        .map(match => match.replace(/<[^>]+>/g, ''))
        .join(' ')
        .trim();
    }
    
    // Fallback: extract readable text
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
    const formData = await req.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return new Response(
        JSON.stringify({ error: 'No file provided' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ];

    // Check file extension as fallback
    const extension = file.name.split('.').pop()?.toLowerCase();
    const allowedExtensions = ['pdf', 'doc', 'docx', 'txt'];
    
    if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(extension || '')) {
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
      JSON.stringify({ error: error instanceof Error ? error.message : 'Failed to parse file' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      addon_subscriptions: {
        Row: {
          addon_type: string
          amount: number
          expires_at: string | null
          firebase_uid: string | null
          id: string
          payment_id: string | null
          purchased_at: string
          razorpay_order_id: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          addon_type: string
          amount: number
          expires_at?: string | null
          firebase_uid?: string | null
          id?: string
          payment_id?: string | null
          purchased_at?: string
          razorpay_order_id?: string | null
          status?: string
          user_id: string
        }
        Update: {
          addon_type?: string
          amount?: number
          expires_at?: string | null
          firebase_uid?: string | null
          id?: string
          payment_id?: string | null
          purchased_at?: string
          razorpay_order_id?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_chat_history: {
        Row: {
          created_at: string
          id: string
          messages: NonNullable<Json>
          session_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          messages?: NonNullable<Json>
          session_id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          messages?: NonNullable<Json>
          session_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_interview_sessions: {
        Row: {
          conversation: NonNullable<Json>
          created_at: string
          ended_at: string | null
          feedback_report: Json | null
          id: string
          interview_type: string
          overall_score: number | null
          started_at: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation?: NonNullable<Json>
          created_at?: string
          ended_at?: string | null
          feedback_report?: Json | null
          id?: string
          interview_type?: string
          overall_score?: number | null
          started_at?: string
          status?: string
          user_id: string
        }
        Update: {
          conversation?: NonNullable<Json>
          created_at?: string
          ended_at?: string | null
          feedback_report?: Json | null
          id?: string
          interview_type?: string
          overall_score?: number | null
          started_at?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      api_usage_log: {
        Row: {
          cost_usd: number
          created_at: string
          function_name: string
          id: string
          tokens_used: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cost_usd?: number
          created_at?: string
          function_name: string
          id?: string
          tokens_used?: number
          user_id: string
        }
        Update: {
          cost_usd?: number
          created_at?: string
          function_name?: string
          id?: string
          tokens_used?: number
          user_id?: string
        }
        Relationships: []
      }
      assessment_results: {
        Row: {
          category_id: string
          category_title: string
          created_at: string
          id: string
          percentage: number
          score: number
          time_taken: number
          total: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          category_title: string
          created_at?: string
          id?: string
          percentage: number
          score: number
          time_taken: number
          total: number
          user_id: string
        }
        Update: {
          category_id?: string
          category_title?: string
          created_at?: string
          id?: string
          percentage?: number
          score?: number
          time_taken?: number
          total?: number
          user_id?: string
        }
        Relationships: []
      }
      automation_logs: {
        Row: {
          completed_at: string | null
          error: string | null
          error_message: string | null
          finished_at: string | null
          function_name: string
          id: string
          jobs_added: number | null
          result: Json | null
          started_at: string
          status: string | null
          success: boolean | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          error?: string | null
          error_message?: string | null
          finished_at?: string | null
          function_name: string
          id?: string
          jobs_added?: number | null
          result?: Json | null
          started_at?: string
          status?: string | null
          success?: boolean | null
        }
        Update: {
          completed_at?: string | null
          error?: string | null
          error_message?: string | null
          finished_at?: string | null
          function_name?: string
          id?: string
          jobs_added?: number | null
          result?: Json | null
          started_at?: string
          status?: string | null
          success?: boolean | null
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author: string | null
          category: string | null
          content: string
          featured_image_url: string | null
          id: string
          is_published: boolean | null
          meta_description: string | null
          published_at: string | null
          read_time_minutes: number | null
          slug: string
          target_keyword: string | null
          title: string
          updated_at: string | null
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          category?: string | null
          content: string
          featured_image_url?: string | null
          id?: string
          is_published?: boolean | null
          meta_description?: string | null
          published_at?: string | null
          read_time_minutes?: number | null
          slug: string
          target_keyword?: string | null
          title: string
          updated_at?: string | null
          view_count?: number | null
        }
        Update: {
          author?: string | null
          category?: string | null
          content?: string
          featured_image_url?: string | null
          id?: string
          is_published?: boolean | null
          meta_description?: string | null
          published_at?: string | null
          read_time_minutes?: number | null
          slug?: string
          target_keyword?: string | null
          title?: string
          updated_at?: string | null
          view_count?: number | null
        }
        Relationships: []
      }
      challenge_submissions: {
        Row: {
          challenge_type: string
          created_at: string
          email: string
          fields: NonNullable<Json>
          id: string
          name: string
          payout_amount: number | null
          status: string
          user_id: string
          verified_views: number | null
        }
        ComputedFields: never
        Insert: {
          challenge_type: string
          created_at?: string
          email: string
          fields?: NonNullable<Json>
          id?: string
          name: string
          payout_amount?: number | null
          status?: string
          user_id: string
          verified_views?: number | null
        }
        Update: {
          challenge_type?: string
          created_at?: string
          email?: string
          fields?: NonNullable<Json>
          id?: string
          name?: string
          payout_amount?: number | null
          status?: string
          user_id?: string
          verified_views?: number | null
        }
        Relationships: []
      }
      company_problems: {
        Row: {
          acceptance_pct: string | null
          company: string
          created_at: string
          difficulty: string | null
          frequency_pct: string | null
          id: string
          last_updated: string
          problem_id: string
          sheet_type: string
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          acceptance_pct?: string | null
          company: string
          created_at?: string
          difficulty?: string | null
          frequency_pct?: string | null
          id?: string
          last_updated?: string
          problem_id: string
          sheet_type: string
          title: string
          url?: string | null
        }
        Update: {
          acceptance_pct?: string | null
          company?: string
          created_at?: string
          difficulty?: string | null
          frequency_pct?: string | null
          id?: string
          last_updated?: string
          problem_id?: string
          sheet_type?: string
          title?: string
          url?: string | null
        }
        Relationships: []
      }
      daily_challenge_ai: {
        Row: {
          ai_summary: string | null
          challenge_date: string
          created_at: string
          difficulty: string | null
          id: string
          link: string | null
          tags: string[] | null
          title: string
        }
        ComputedFields: never
        Insert: {
          ai_summary?: string | null
          challenge_date: string
          created_at?: string
          difficulty?: string | null
          id?: string
          link?: string | null
          tags?: string[] | null
          title: string
        }
        Update: {
          ai_summary?: string | null
          challenge_date?: string
          created_at?: string
          difficulty?: string | null
          id?: string
          link?: string | null
          tags?: string[] | null
          title?: string
        }
        Relationships: []
      }
      daily_challenge_submissions: {
        Row: {
          challenge_id: string
          code_submitted: string | null
          id: string
          solved_at: string
          time_taken_seconds: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          challenge_id: string
          code_submitted?: string | null
          id?: string
          solved_at?: string
          time_taken_seconds?: number | null
          user_id: string
        }
        Update: {
          challenge_id?: string
          code_submitted?: string | null
          id?: string
          solved_at?: string
          time_taken_seconds?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_challenge_submissions_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "daily_challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_challenges: {
        Row: {
          challenge_date: string
          constraints: string | null
          created_at: string
          difficulty: string
          examples: NonNullable<Json>
          hint: string | null
          id: string
          problem_statement: string
          solution_code: string | null
          solved_count: number
          title: string
          topic: string
        }
        ComputedFields: never
        Insert: {
          challenge_date?: string
          constraints?: string | null
          created_at?: string
          difficulty?: string
          examples?: NonNullable<Json>
          hint?: string | null
          id?: string
          problem_statement: string
          solution_code?: string | null
          solved_count?: number
          title: string
          topic?: string
        }
        Update: {
          challenge_date?: string
          constraints?: string | null
          created_at?: string
          difficulty?: string
          examples?: NonNullable<Json>
          hint?: string | null
          id?: string
          problem_statement?: string
          solution_code?: string | null
          solved_count?: number
          title?: string
          topic?: string
        }
        Relationships: []
      }
      interview_ai_access_state: {
        Row: {
          blocked_status: number
          message: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blocked_status: number
          message: string
          updated_at?: string
          user_id: string
        }
        Update: {
          blocked_status?: number
          message?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      interview_experiences: {
        Row: {
          approved: boolean
          batch_year: string
          company_slug: string
          display_name: string | null
          id: string
          outcome: string
          rejected: boolean
          role: string
          rounds_description: string
          submitted_at: string
          tips: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          approved?: boolean
          batch_year: string
          company_slug: string
          display_name?: string | null
          id?: string
          outcome?: string
          rejected?: boolean
          role: string
          rounds_description: string
          submitted_at?: string
          tips?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          approved?: boolean
          batch_year?: string
          company_slug?: string
          display_name?: string | null
          id?: string
          outcome?: string
          rejected?: boolean
          role?: string
          rounds_description?: string
          submitted_at?: string
          tips?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      interview_history: {
        Row: {
          created_at: string
          feedback: string | null
          firebase_uid: string
          id: string
          messages: NonNullable<Json>
          resume_text: string | null
          role: string
          score: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          feedback?: string | null
          firebase_uid: string
          id?: string
          messages?: NonNullable<Json>
          resume_text?: string | null
          role: string
          score?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          feedback?: string | null
          firebase_uid?: string
          id?: string
          messages?: NonNullable<Json>
          resume_text?: string | null
          role?: string
          score?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      job_alert_preferences: {
        Row: {
          consent_given_at: string | null
          created_at: string
          email_enabled: boolean
          graduation_batches: string[]
          id: string
          job_types: string[]
          locations: string[]
          remote_preference: string | null
          role_categories: string[]
          skills: string[]
          telegram_enabled: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consent_given_at?: string | null
          created_at?: string
          email_enabled?: boolean
          graduation_batches?: string[]
          id?: string
          job_types?: string[]
          locations?: string[]
          remote_preference?: string | null
          role_categories?: string[]
          skills?: string[]
          telegram_enabled?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          consent_given_at?: string | null
          created_at?: string
          email_enabled?: boolean
          graduation_batches?: string[]
          id?: string
          job_types?: string[]
          locations?: string[]
          remote_preference?: string | null
          role_categories?: string[]
          skills?: string[]
          telegram_enabled?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      job_clicks: {
        Row: {
          clicked_at: string
          id: string
          job_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          clicked_at?: string
          id?: string
          job_id?: string | null
          user_id?: string | null
        }
        Update: {
          clicked_at?: string
          id?: string
          job_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_clicks_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      job_import_runs: {
        Row: {
          apify_actor_id: string | null
          completed_at: string | null
          created_at: string
          duplicates_found: number
          error_log: string | null
          id: string
          records_created: number
          records_received: number
          records_rejected: number
          records_updated: number
          run_id: string | null
          search_configuration: NonNullable<Json>
          source_name: string | null
          started_at: string
          trigger_type: string
        }
        ComputedFields: never
        Insert: {
          apify_actor_id?: string | null
          completed_at?: string | null
          created_at?: string
          duplicates_found?: number
          error_log?: string | null
          id?: string
          records_created?: number
          records_received?: number
          records_rejected?: number
          records_updated?: number
          run_id?: string | null
          search_configuration?: NonNullable<Json>
          source_name?: string | null
          started_at?: string
          trigger_type?: string
        }
        Update: {
          apify_actor_id?: string | null
          completed_at?: string | null
          created_at?: string
          duplicates_found?: number
          error_log?: string | null
          id?: string
          records_created?: number
          records_received?: number
          records_rejected?: number
          records_updated?: number
          run_id?: string | null
          search_configuration?: NonNullable<Json>
          source_name?: string | null
          started_at?: string
          trigger_type?: string
        }
        Relationships: []
      }
      job_reports: {
        Row: {
          created_at: string
          id: string
          job_id: string
          report_message: string | null
          report_type: string
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          job_id: string
          report_message?: string | null
          report_type: string
          status?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          job_id?: string
          report_message?: string | null
          report_type?: string
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_reports_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      job_sources: {
        Row: {
          created_at: string
          enabled: boolean
          id: string
          name: string
          source_base_url: string | null
          source_type: string
          terms_reviewed_at: string | null
          trust_score: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          id?: string
          name: string
          source_base_url?: string | null
          source_type?: string
          terms_reviewed_at?: string | null
          trust_score?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          id?: string
          name?: string
          source_base_url?: string | null
          source_type?: string
          terms_reviewed_at?: string | null
          trust_score?: number
          updated_at?: string
        }
        Relationships: []
      }
      jobs: {
        Row: {
          apply_url: string | null
          canonical_job_id: string | null
          category: string | null
          city: string | null
          company_domain: string | null
          company_logo_url: string | null
          company_name: string | null
          company_slug: string | null
          company_type: string | null
          company_website: string | null
          created_at: string
          currency: string | null
          date_posted_original: string | null
          description: string | null
          duplicate_key: string | null
          duplicate_score: number | null
          education_requirements: string | null
          eligible_batches: string[]
          employment_type: string | null
          experience_max: number | null
          experience_min: number | null
          external_id: string
          has_ppo: boolean | null
          id: string
          import_run_id: string | null
          imported_at: string
          is_active: boolean | null
          is_faang: boolean | null
          is_internship: boolean | null
          is_remote: boolean
          is_verified: boolean
          job_id: string
          job_title: string
          last_verified_at: string | null
          location: string | null
          location_city: string | null
          location_country: string | null
          location_state: string | null
          location_type: string | null
          official_apply_url: string | null
          posted_date: string | null
          preferred_skills: string[]
          published_at: string | null
          raw_payload: Json | null
          required_skills: string[]
          responsibilities: string[]
          reviewed_by: string | null
          role_category: string | null
          salary_display: string | null
          salary_max: number | null
          salary_min: number | null
          salary_period: string | null
          seo_description: string | null
          seo_title: string | null
          skills: string[] | null
          slug: string | null
          source: string | null
          source_name: string | null
          source_type: string | null
          source_url: string | null
          status: string
          stipend_max: number | null
          stipend_min: number | null
          updated_at: string
          valid_through: string | null
          work_mode: string | null
        }
        ComputedFields: never
        Insert: {
          apply_url?: string | null
          canonical_job_id?: string | null
          category?: string | null
          city?: string | null
          company_domain?: string | null
          company_logo_url?: string | null
          company_name?: string | null
          company_slug?: string | null
          company_type?: string | null
          company_website?: string | null
          created_at?: string
          currency?: string | null
          date_posted_original?: string | null
          description?: string | null
          duplicate_key?: string | null
          duplicate_score?: number | null
          education_requirements?: string | null
          eligible_batches?: string[]
          employment_type?: string | null
          experience_max?: number | null
          experience_min?: number | null
          external_id: string
          has_ppo?: boolean | null
          id?: string
          import_run_id?: string | null
          imported_at?: string
          is_active?: boolean | null
          is_faang?: boolean | null
          is_internship?: boolean | null
          is_remote?: boolean
          is_verified?: boolean
          job_id: string
          job_title: string
          last_verified_at?: string | null
          location?: string | null
          location_city?: string | null
          location_country?: string | null
          location_state?: string | null
          location_type?: string | null
          official_apply_url?: string | null
          posted_date?: string | null
          preferred_skills?: string[]
          published_at?: string | null
          raw_payload?: Json | null
          required_skills?: string[]
          responsibilities?: string[]
          reviewed_by?: string | null
          role_category?: string | null
          salary_display?: string | null
          salary_max?: number | null
          salary_min?: number | null
          salary_period?: string | null
          seo_description?: string | null
          seo_title?: string | null
          skills?: string[] | null
          slug?: string | null
          source?: string | null
          source_name?: string | null
          source_type?: string | null
          source_url?: string | null
          status?: string
          stipend_max?: number | null
          stipend_min?: number | null
          updated_at?: string
          valid_through?: string | null
          work_mode?: string | null
        }
        Update: {
          apply_url?: string | null
          canonical_job_id?: string | null
          category?: string | null
          city?: string | null
          company_domain?: string | null
          company_logo_url?: string | null
          company_name?: string | null
          company_slug?: string | null
          company_type?: string | null
          company_website?: string | null
          created_at?: string
          currency?: string | null
          date_posted_original?: string | null
          description?: string | null
          duplicate_key?: string | null
          duplicate_score?: number | null
          education_requirements?: string | null
          eligible_batches?: string[]
          employment_type?: string | null
          experience_max?: number | null
          experience_min?: number | null
          external_id?: string
          has_ppo?: boolean | null
          id?: string
          import_run_id?: string | null
          imported_at?: string
          is_active?: boolean | null
          is_faang?: boolean | null
          is_internship?: boolean | null
          is_remote?: boolean
          is_verified?: boolean
          job_id?: string
          job_title?: string
          last_verified_at?: string | null
          location?: string | null
          location_city?: string | null
          location_country?: string | null
          location_state?: string | null
          location_type?: string | null
          official_apply_url?: string | null
          posted_date?: string | null
          preferred_skills?: string[]
          published_at?: string | null
          raw_payload?: Json | null
          required_skills?: string[]
          responsibilities?: string[]
          reviewed_by?: string | null
          role_category?: string | null
          salary_display?: string | null
          salary_max?: number | null
          salary_min?: number | null
          salary_period?: string | null
          seo_description?: string | null
          seo_title?: string | null
          skills?: string[] | null
          slug?: string | null
          source?: string | null
          source_name?: string | null
          source_type?: string | null
          source_url?: string | null
          status?: string
          stipend_max?: number | null
          stipend_min?: number | null
          updated_at?: string
          valid_through?: string | null
          work_mode?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "jobs_canonical_fk"
            columns: ["canonical_job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_subscribers: {
        Row: {
          email: string
          id: string
          source: string | null
          subscribed_at: string
        }
        ComputedFields: never
        Insert: {
          email: string
          id?: string
          source?: string | null
          subscribed_at?: string
        }
        Update: {
          email?: string
          id?: string
          source?: string | null
          subscribed_at?: string
        }
        Relationships: []
      }
      problem_notes: {
        Row: {
          created_at: string
          firebase_uid: string
          id: string
          note: string
          problem_category: string | null
          problem_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          firebase_uid: string
          id?: string
          note: string
          problem_category?: string | null
          problem_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          firebase_uid?: string
          id?: string
          note?: string
          problem_category?: string | null
          problem_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      problem_progress: {
        Row: {
          difficulty: string | null
          firebase_uid: string
          id: string
          problem_category: string | null
          problem_name: string
          solved_at: string
        }
        ComputedFields: never
        Insert: {
          difficulty?: string | null
          firebase_uid: string
          id?: string
          problem_category?: string | null
          problem_name: string
          solved_at?: string
        }
        Update: {
          difficulty?: string | null
          firebase_uid?: string
          id?: string
          problem_category?: string | null
          problem_name?: string
          solved_at?: string
        }
        Relationships: []
      }
      problems: {
        Row: {
          created_at: string | null
          difficulty: string | null
          id: string
          is_checked: boolean | null
          link: string | null
          notes: string | null
          solved_at: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          difficulty?: string | null
          id?: string
          is_checked?: boolean | null
          link?: string | null
          notes?: string | null
          solved_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          difficulty?: string | null
          id?: string
          is_checked?: boolean | null
          link?: string | null
          notes?: string | null
          solved_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          branch: string | null
          college_name: string | null
          created_at: string
          current_study: string | null
          email: string | null
          firebase_uid: string
          id: string
          name: string | null
          role: string
          updated_at: string
          user_id: string | null
          year: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          branch?: string | null
          college_name?: string | null
          created_at?: string
          current_study?: string | null
          email?: string | null
          firebase_uid: string
          id?: string
          name?: string | null
          role?: string
          updated_at?: string
          user_id?: string | null
          year?: string | null
        }
        Update: {
          avatar_url?: string | null
          branch?: string | null
          college_name?: string | null
          created_at?: string
          current_study?: string | null
          email?: string | null
          firebase_uid?: string
          id?: string
          name?: string | null
          role?: string
          updated_at?: string
          user_id?: string | null
          year?: string | null
        }
        Relationships: []
      }
      r2i_preparations: {
        Row: {
          created_at: string
          free_use: boolean
          id: string
          project_requests: number
          resume_hash: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          free_use?: boolean
          id?: string
          project_requests?: number
          resume_hash: string
          user_id: string
        }
        Update: {
          created_at?: string
          free_use?: boolean
          id?: string
          project_requests?: number
          resume_hash?: string
          user_id?: string
        }
        Relationships: []
      }
      resume_reviews: {
        Row: {
          analysis_result: Json | null
          created_at: string
          expert_assigned_to: string | null
          id: string
          resume_text: string | null
          revised_resume_url: string | null
          status: string
          target_role: string
          tier: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analysis_result?: Json | null
          created_at?: string
          expert_assigned_to?: string | null
          id?: string
          resume_text?: string | null
          revised_resume_url?: string | null
          status?: string
          target_role?: string
          tier?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          analysis_result?: Json | null
          created_at?: string
          expert_assigned_to?: string | null
          id?: string
          resume_text?: string | null
          revised_resume_url?: string | null
          status?: string
          target_role?: string
          tier?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      roadmap_progress: {
        Row: {
          completed_keys: string[]
          created_at: string
          id: string
          roadmap_slug: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_keys?: string[]
          created_at?: string
          id?: string
          roadmap_slug: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_keys?: string[]
          created_at?: string
          id?: string
          roadmap_slug?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      routine_tasks: {
        Row: {
          completed_at: string | null
          created_at: string
          firebase_uid: string
          id: string
          is_completed: boolean | null
          routine_id: string
          sort_order: number | null
          title: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          firebase_uid: string
          id?: string
          is_completed?: boolean | null
          routine_id: string
          sort_order?: number | null
          title: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          firebase_uid?: string
          id?: string
          is_completed?: boolean | null
          routine_id?: string
          sort_order?: number | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "routine_tasks_routine_id_fkey"
            columns: ["routine_id"]
            isOneToOne: false
            referencedRelation: "routine_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      routine_templates: {
        Row: {
          created_at: string
          description: string | null
          firebase_uid: string
          id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          firebase_uid: string
          id?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          firebase_uid?: string
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      routines: {
        Row: {
          created_at: string | null
          days: string[] | null
          description: string | null
          id: string
          is_active: boolean | null
          time: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          days?: string[] | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          time?: string | null
          title: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          days?: string[] | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          time?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      saved_jobs: {
        Row: {
          created_at: string
          id: string
          job_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          job_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          job_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_jobs_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      student_profiles: {
        Row: {
          created_at: string
          graduation_year: string | null
          id: string
          onboarding_completed: boolean
          onboarding_skipped: boolean
          placement_timeline: string | null
          preferred_language: string | null
          skill_level: string | null
          target_companies: string[]
          target_role: string | null
          updated_at: string
          user_id: string
          weekly_goal_problems: number
          weekly_hours: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          graduation_year?: string | null
          id?: string
          onboarding_completed?: boolean
          onboarding_skipped?: boolean
          placement_timeline?: string | null
          preferred_language?: string | null
          skill_level?: string | null
          target_companies?: string[]
          target_role?: string | null
          updated_at?: string
          user_id: string
          weekly_goal_problems?: number
          weekly_hours?: number | null
        }
        Update: {
          created_at?: string
          graduation_year?: string | null
          id?: string
          onboarding_completed?: boolean
          onboarding_skipped?: boolean
          placement_timeline?: string | null
          preferred_language?: string | null
          skill_level?: string | null
          target_companies?: string[]
          target_role?: string | null
          updated_at?: string
          user_id?: string
          weekly_goal_problems?: number
          weekly_hours?: number | null
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          email: string | null
          expires_at: string | null
          firebase_uid: string
          id: string
          order_id: string | null
          payment_id: string | null
          payment_method: string | null
          phone: string | null
          plan: string
          plan_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          description?: string | null
          email?: string | null
          expires_at?: string | null
          firebase_uid: string
          id?: string
          order_id?: string | null
          payment_id?: string | null
          payment_method?: string | null
          phone?: string | null
          plan: string
          plan_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          email?: string | null
          expires_at?: string | null
          firebase_uid?: string
          id?: string
          order_id?: string | null
          payment_id?: string | null
          payment_method?: string | null
          phone?: string | null
          plan?: string
          plan_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      success_stories: {
        Row: {
          college_name: string
          company_name: string
          created_at: string
          id: string
          job_role: string
          linkedin_url: string
          name: string
          package_lpa: string | null
          photo_url: string | null
          status: string
          story: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          college_name: string
          company_name: string
          created_at?: string
          id?: string
          job_role: string
          linkedin_url: string
          name: string
          package_lpa?: string | null
          photo_url?: string | null
          status?: string
          story: string
          user_id: string
        }
        Update: {
          college_name?: string
          company_name?: string
          created_at?: string
          id?: string
          job_role?: string
          linkedin_url?: string
          name?: string
          package_lpa?: string | null
          photo_url?: string | null
          status?: string
          story?: string
          user_id?: string
        }
        Relationships: []
      }
      tasks: {
        Row: {
          completed: boolean | null
          created_at: string | null
          id: string
          title: string
          user_id: string
          week_day: string | null
        }
        ComputedFields: never
        Insert: {
          completed?: boolean | null
          created_at?: string | null
          id?: string
          title: string
          user_id: string
          week_day?: string | null
        }
        Update: {
          completed?: boolean | null
          created_at?: string | null
          id?: string
          title?: string
          user_id?: string
          week_day?: string | null
        }
        Relationships: []
      }
      user_problem_progress: {
        Row: {
          company: string | null
          created_at: string
          id: string
          problem_id: string
          solved: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          id?: string
          problem_id: string
          solved?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          company?: string | null
          created_at?: string
          id?: string
          problem_id?: string
          solved?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      webhook_events: {
        Row: {
          amount: number | null
          created_at: string
          email: string | null
          error_message: string | null
          event_type: string | null
          firebase_uid: string | null
          id: string
          kind: string | null
          order_id: string | null
          outcome: string
          payment_id: string | null
          plan_id: string | null
          raw_payload: Json | null
          razorpay_event_id: string | null
          signature_valid: boolean | null
          source: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          created_at?: string
          email?: string | null
          error_message?: string | null
          event_type?: string | null
          firebase_uid?: string | null
          id?: string
          kind?: string | null
          order_id?: string | null
          outcome?: string
          payment_id?: string | null
          plan_id?: string | null
          raw_payload?: Json | null
          razorpay_event_id?: string | null
          signature_valid?: boolean | null
          source?: string
        }
        Update: {
          amount?: number | null
          created_at?: string
          email?: string | null
          error_message?: string | null
          event_type?: string | null
          firebase_uid?: string | null
          id?: string
          kind?: string | null
          order_id?: string | null
          outcome?: string
          payment_id?: string | null
          plan_id?: string | null
          raw_payload?: Json | null
          razorpay_event_id?: string | null
          signature_valid?: boolean | null
          source?: string
        }
        Relationships: []
      }
      weekly_tasks: {
        Row: {
          completed_at: string | null
          created_at: string
          day_of_week: number
          firebase_uid: string
          id: string
          is_completed: boolean | null
          sort_order: number | null
          title: string
          week_start_date: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          day_of_week: number
          firebase_uid: string
          id?: string
          is_completed?: boolean | null
          sort_order?: number | null
          title: string
          week_start_date: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          day_of_week?: number
          firebase_uid?: string
          id?: string
          is_completed?: boolean | null
          sort_order?: number | null
          title?: string
          week_start_date?: string
        }
        Relationships: []
      }
    }
    Views: {
      companies_index: {
        Row: {
          company: string | null
          problem_count: number | null
          sheet_type: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      get_city_job_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          city: string
          count: number
        }[]
      }
      get_firebase_uid: { Args: Record<PropertyKey, never>; Returns: string }
      has_active_subscription: { Args: { _uid: string }; Returns: boolean }
      has_feature_access: { Args: { _feature: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_site_owner: { Args: Record<PropertyKey, never>; Returns: boolean }
      reel_pool_paid_total: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      reserve_r2i_preparation: {
        Args: { _resume_hash: string; _run_id?: string }
        Returns: string
      }
    }
    Enums: {
      app_role: "free" | "premium" | "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["free", "premium", "admin"],
    },
  },
} as const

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
      admin_tasks: {
        Row: {
          assigned_to: string | null
          created_at: string
          due_at: string | null
          id: string
          priority: string
          status: string
          title: string
        }
        Insert: {
          assigned_to?: string | null
          created_at?: string
          due_at?: string | null
          id?: string
          priority?: string
          status?: string
          title: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          due_at?: string | null
          id?: string
          priority?: string
          status?: string
          title?: string
        }
        Relationships: []
      }
      ai_briefs: {
        Row: {
          content_json: Json
          created_at: string
          id: string
          interview_id: string
        }
        Insert: {
          content_json?: Json
          created_at?: string
          id?: string
          interview_id: string
        }
        Update: {
          content_json?: Json
          created_at?: string
          id?: string
          interview_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_briefs_interview_id_fkey"
            columns: ["interview_id"]
            isOneToOne: false
            referencedRelation: "interviews"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          session_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          session_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "ai_chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_chat_sessions: {
        Row: {
          created_at: string
          id: string
          title: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_settings: {
        Row: {
          id: string
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          id?: string
          key: string
          updated_at?: string
          value?: Json
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      ai_usage_logs: {
        Row: {
          cost_usd: number
          created_at: string
          feature: string
          id: string
          latency_ms: number
          metadata: Json | null
          tokens: number
          user_id: string | null
        }
        Insert: {
          cost_usd?: number
          created_at?: string
          feature: string
          id?: string
          latency_ms?: number
          metadata?: Json | null
          tokens?: number
          user_id?: string | null
        }
        Update: {
          cost_usd?: number
          created_at?: string
          feature?: string
          id?: string
          latency_ms?: number
          metadata?: Json | null
          tokens?: number
          user_id?: string | null
        }
        Relationships: []
      }
      applications: {
        Row: {
          candidate_id: string
          created_at: string
          current_stage: string
          id: string
          job_id: string
          stage_history: Json | null
          updated_at: string
        }
        Insert: {
          candidate_id: string
          created_at?: string
          current_stage?: string
          id?: string
          job_id: string
          stage_history?: Json | null
          updated_at?: string
        }
        Update: {
          candidate_id?: string
          created_at?: string
          current_stage?: string
          id?: string
          job_id?: string
          stage_history?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "applications_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      approval_requests: {
        Row: {
          ai_suggestions: Json | null
          created_at: string
          decided_at: string | null
          decision_reason: string | null
          id: string
          requested_by: string
          requisition_id: string
          reviewer_id: string | null
          status: string
        }
        Insert: {
          ai_suggestions?: Json | null
          created_at?: string
          decided_at?: string | null
          decision_reason?: string | null
          id?: string
          requested_by: string
          requisition_id: string
          reviewer_id?: string | null
          status?: string
        }
        Update: {
          ai_suggestions?: Json | null
          created_at?: string
          decided_at?: string | null
          decision_reason?: string | null
          id?: string
          requested_by?: string
          requisition_id?: string
          reviewer_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "approval_requests_requisition_id_fkey"
            columns: ["requisition_id"]
            isOneToOne: false
            referencedRelation: "requisitions"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_alerts: {
        Row: {
          created_at: string
          entity_id: string | null
          entity_type: string
          id: string
          reason_text: string
          rule_key: string
          severity: string
          status: string
        }
        Insert: {
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: string
          reason_text: string
          rule_key: string
          severity?: string
          status?: string
        }
        Update: {
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          reason_text?: string
          rule_key?: string
          severity?: string
          status?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action_type: string
          created_at: string
          department_id: string | null
          entity_id: string | null
          entity_type: string
          id: string
          metadata_json: Json | null
          new_value_json: Json | null
          old_value_json: Json | null
          performed_by_role: string | null
          performed_by_user_id: string | null
          severity: string
        }
        Insert: {
          action_type: string
          created_at?: string
          department_id?: string | null
          entity_id?: string | null
          entity_type: string
          id?: string
          metadata_json?: Json | null
          new_value_json?: Json | null
          old_value_json?: Json | null
          performed_by_role?: string | null
          performed_by_user_id?: string | null
          severity?: string
        }
        Update: {
          action_type?: string
          created_at?: string
          department_id?: string | null
          entity_id?: string | null
          entity_type?: string
          id?: string
          metadata_json?: Json | null
          new_value_json?: Json | null
          old_value_json?: Json | null
          performed_by_role?: string | null
          performed_by_user_id?: string | null
          severity?: string
        }
        Relationships: []
      }
      bias_rules: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_enabled: boolean
          name: string
          threshold: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_enabled?: boolean
          name: string
          threshold?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_enabled?: boolean
          name?: string
          threshold?: number
          updated_at?: string
        }
        Relationships: []
      }
      candidate_documents: {
        Row: {
          candidate_id: string
          created_at: string
          doc_type: string
          file_url: string | null
          id: string
          updated_at: string
          verified_status: string
        }
        Insert: {
          candidate_id: string
          created_at?: string
          doc_type: string
          file_url?: string | null
          id?: string
          updated_at?: string
          verified_status?: string
        }
        Update: {
          candidate_id?: string
          created_at?: string
          doc_type?: string
          file_url?: string | null
          id?: string
          updated_at?: string
          verified_status?: string
        }
        Relationships: []
      }
      candidate_messaging_consent: {
        Row: {
          candidate_id: string
          consent_source: string | null
          created_at: string
          id: string
          opted_in: boolean
          opted_in_at: string | null
          opted_out_at: string | null
          phone_e164: string
          updated_at: string
        }
        Insert: {
          candidate_id: string
          consent_source?: string | null
          created_at?: string
          id?: string
          opted_in?: boolean
          opted_in_at?: string | null
          opted_out_at?: string | null
          phone_e164: string
          updated_at?: string
        }
        Update: {
          candidate_id?: string
          consent_source?: string | null
          created_at?: string
          id?: string
          opted_in?: boolean
          opted_in_at?: string | null
          opted_out_at?: string | null
          phone_e164?: string
          updated_at?: string
        }
        Relationships: []
      }
      candidate_missing_fields: {
        Row: {
          application_id: string
          assigned_to: string | null
          created_at: string
          evidence_source: string | null
          field_key: string
          id: string
          last_requested_at: string | null
          resolved_at: string | null
          status: string
          updated_at: string
          value_text: string | null
        }
        Insert: {
          application_id: string
          assigned_to?: string | null
          created_at?: string
          evidence_source?: string | null
          field_key: string
          id?: string
          last_requested_at?: string | null
          resolved_at?: string | null
          status?: string
          updated_at?: string
          value_text?: string | null
        }
        Update: {
          application_id?: string
          assigned_to?: string | null
          created_at?: string
          evidence_source?: string | null
          field_key?: string
          id?: string
          last_requested_at?: string | null
          resolved_at?: string | null
          status?: string
          updated_at?: string
          value_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidate_missing_fields_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      candidates: {
        Row: {
          created_at: string
          cv_questions: Json | null
          cv_summary: Json | null
          documents: Json | null
          education: string | null
          email: string | null
          experience_summary: string | null
          id: string
          interview_score: number | null
          interview_summary: Json | null
          interview_transcript: string | null
          is_verified: boolean | null
          job_posting_id: string
          location: string | null
          name: string
          notice_period: string | null
          phone: string | null
          phone_e164: string | null
          resume_filename: string | null
          resume_url: string | null
          salary_expectation: string | null
          skills_data: Json | null
          stage: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          cv_questions?: Json | null
          cv_summary?: Json | null
          documents?: Json | null
          education?: string | null
          email?: string | null
          experience_summary?: string | null
          id?: string
          interview_score?: number | null
          interview_summary?: Json | null
          interview_transcript?: string | null
          is_verified?: boolean | null
          job_posting_id: string
          location?: string | null
          name: string
          notice_period?: string | null
          phone?: string | null
          phone_e164?: string | null
          resume_filename?: string | null
          resume_url?: string | null
          salary_expectation?: string | null
          skills_data?: Json | null
          stage?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          cv_questions?: Json | null
          cv_summary?: Json | null
          documents?: Json | null
          education?: string | null
          email?: string | null
          experience_summary?: string | null
          id?: string
          interview_score?: number | null
          interview_summary?: Json | null
          interview_transcript?: string | null
          is_verified?: boolean | null
          job_posting_id?: string
          location?: string | null
          name?: string
          notice_period?: string | null
          phone?: string | null
          phone_e164?: string | null
          resume_filename?: string | null
          resume_url?: string | null
          salary_expectation?: string | null
          skills_data?: Json | null
          stage?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidates_job_posting_id_fkey"
            columns: ["job_posting_id"]
            isOneToOne: false
            referencedRelation: "job_postings"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_settings: {
        Row: {
          data_retention_days: number
          export_requires_approval: boolean
          id: string
          updated_at: string
        }
        Insert: {
          data_retention_days?: number
          export_requires_approval?: boolean
          id?: string
          updated_at?: string
        }
        Update: {
          data_retention_days?: number
          export_requires_approval?: boolean
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      document_requests: {
        Row: {
          case_id: string
          created_at: string
          doc_type: string
          id: string
          status: string
          updated_at: string
        }
        Insert: {
          case_id: string
          created_at?: string
          doc_type: string
          id?: string
          status?: string
          updated_at?: string
        }
        Update: {
          case_id?: string
          created_at?: string
          doc_type?: string
          id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "document_requests_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "hr_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_cases: {
        Row: {
          assigned_hr: string | null
          candidate_id: string
          created_at: string
          id: string
          requisition_id: string | null
          stage: string
          updated_at: string
        }
        Insert: {
          assigned_hr?: string | null
          candidate_id: string
          created_at?: string
          id?: string
          requisition_id?: string | null
          stage?: string
          updated_at?: string
        }
        Update: {
          assigned_hr?: string | null
          candidate_id?: string
          created_at?: string
          id?: string
          requisition_id?: string | null
          stage?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hr_cases_requisition_id_fkey"
            columns: ["requisition_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      hr_round_feedback: {
        Row: {
          case_id: string
          created_at: string
          id: string
          notes: string | null
          ratings_json: Json
          recommendation: string
          updated_at: string
        }
        Insert: {
          case_id: string
          created_at?: string
          id?: string
          notes?: string | null
          ratings_json?: Json
          recommendation?: string
          updated_at?: string
        }
        Update: {
          case_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          ratings_json?: Json
          recommendation?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hr_round_feedback_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "hr_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      integrations: {
        Row: {
          details: Json | null
          id: string
          last_checked_at: string | null
          name: string
          status: string
          updated_at: string
        }
        Insert: {
          details?: Json | null
          id?: string
          last_checked_at?: string | null
          name: string
          status?: string
          updated_at?: string
        }
        Update: {
          details?: Json | null
          id?: string
          last_checked_at?: string | null
          name?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      interview_feedback: {
        Row: {
          created_at: string
          id: string
          interview_id: string
          notes_text: string | null
          recommendation: string
          reviewer_id: string
          scorecard_json: Json
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          interview_id: string
          notes_text?: string | null
          recommendation?: string
          reviewer_id: string
          scorecard_json?: Json
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          interview_id?: string
          notes_text?: string | null
          recommendation?: string
          reviewer_id?: string
          scorecard_json?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "interview_feedback_interview_id_fkey"
            columns: ["interview_id"]
            isOneToOne: false
            referencedRelation: "interviews"
            referencedColumns: ["id"]
          },
        ]
      }
      interview_plans: {
        Row: {
          competency_focus: Json | null
          created_at: string
          duration_minutes: number | null
          id: string
          mode: string | null
          panel_members: Json | null
          requisition_id: string
          round_name: string
          round_number: number
          scorecard_template: string | null
        }
        Insert: {
          competency_focus?: Json | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          mode?: string | null
          panel_members?: Json | null
          requisition_id: string
          round_name: string
          round_number?: number
          scorecard_template?: string | null
        }
        Update: {
          competency_focus?: Json | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          mode?: string | null
          panel_members?: Json | null
          requisition_id?: string
          round_name?: string
          round_number?: number
          scorecard_template?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "interview_plans_requisition_id_fkey"
            columns: ["requisition_id"]
            isOneToOne: false
            referencedRelation: "requisitions"
            referencedColumns: ["id"]
          },
        ]
      }
      interview_summaries: {
        Row: {
          candidate_shareable_summary: string | null
          created_at: string
          id: string
          internal_notes: string | null
          interview_id: string
          is_shareable_to_candidate: boolean | null
          next_round_prep: string | null
        }
        Insert: {
          candidate_shareable_summary?: string | null
          created_at?: string
          id?: string
          internal_notes?: string | null
          interview_id: string
          is_shareable_to_candidate?: boolean | null
          next_round_prep?: string | null
        }
        Update: {
          candidate_shareable_summary?: string | null
          created_at?: string
          id?: string
          internal_notes?: string | null
          interview_id?: string
          is_shareable_to_candidate?: boolean | null
          next_round_prep?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "interview_summaries_interview_id_fkey"
            columns: ["interview_id"]
            isOneToOne: false
            referencedRelation: "interviews"
            referencedColumns: ["id"]
          },
        ]
      }
      interviews: {
        Row: {
          application_id: string
          candidate_instructions: string | null
          created_at: string
          id: string
          interview_type: string
          meeting_link: string | null
          panel_members: Json | null
          panel_visible_details: Json | null
          round_number: number
          scheduled_end: string | null
          scheduled_start: string | null
          status: string
          updated_at: string
        }
        Insert: {
          application_id: string
          candidate_instructions?: string | null
          created_at?: string
          id?: string
          interview_type?: string
          meeting_link?: string | null
          panel_members?: Json | null
          panel_visible_details?: Json | null
          round_number?: number
          scheduled_end?: string | null
          scheduled_start?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          application_id?: string
          candidate_instructions?: string | null
          created_at?: string
          id?: string
          interview_type?: string
          meeting_link?: string | null
          panel_members?: Json | null
          panel_visible_details?: Json | null
          round_number?: number
          scheduled_end?: string | null
          scheduled_start?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "interviews_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      jd_assistant_chats: {
        Row: {
          created_at: string
          id: string
          messages_json: Json
          requisition_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          messages_json?: Json
          requisition_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          messages_json?: Json
          requisition_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "jd_assistant_chats_requisition_id_fkey"
            columns: ["requisition_id"]
            isOneToOne: false
            referencedRelation: "requisitions"
            referencedColumns: ["id"]
          },
        ]
      }
      jd_documents: {
        Row: {
          content: string | null
          created_at: string
          id: string
          mode: string
          requisition_id: string
          role_title: string | null
          section_key: string
          section_title: string
          sort_order: number | null
          updated_at: string
        }
        Insert: {
          content?: string | null
          created_at?: string
          id?: string
          mode?: string
          requisition_id: string
          role_title?: string | null
          section_key: string
          section_title: string
          sort_order?: number | null
          updated_at?: string
        }
        Update: {
          content?: string | null
          created_at?: string
          id?: string
          mode?: string
          requisition_id?: string
          role_title?: string | null
          section_key?: string
          section_title?: string
          sort_order?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "jd_documents_requisition_id_fkey"
            columns: ["requisition_id"]
            isOneToOne: false
            referencedRelation: "requisitions"
            referencedColumns: ["id"]
          },
        ]
      }
      jd_skills: {
        Row: {
          created_at: string
          id: string
          is_must_have: boolean | null
          min_years: number | null
          notes: string | null
          requisition_id: string
          skill_name: string
          weight: number | null
        }
        Insert: {
          created_at?: string
          id?: string
          is_must_have?: boolean | null
          min_years?: number | null
          notes?: string | null
          requisition_id: string
          skill_name: string
          weight?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          is_must_have?: boolean | null
          min_years?: number | null
          notes?: string | null
          requisition_id?: string
          skill_name?: string
          weight?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "jd_skills_requisition_id_fkey"
            columns: ["requisition_id"]
            isOneToOne: false
            referencedRelation: "requisitions"
            referencedColumns: ["id"]
          },
        ]
      }
      jd_versions: {
        Row: {
          content_json: Json
          created_at: string
          id: string
          jd_document_id: string
          requisition_id: string
          version_no: number
        }
        Insert: {
          content_json?: Json
          created_at?: string
          id?: string
          jd_document_id: string
          requisition_id: string
          version_no?: number
        }
        Update: {
          content_json?: Json
          created_at?: string
          id?: string
          jd_document_id?: string
          requisition_id?: string
          version_no?: number
        }
        Relationships: [
          {
            foreignKeyName: "jd_versions_jd_document_id_fkey"
            columns: ["jd_document_id"]
            isOneToOne: false
            referencedRelation: "jd_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jd_versions_requisition_id_fkey"
            columns: ["requisition_id"]
            isOneToOne: false
            referencedRelation: "requisitions"
            referencedColumns: ["id"]
          },
        ]
      }
      job_postings: {
        Row: {
          created_at: string
          custom_sections: Json | null
          department: string | null
          description: string | null
          employment_type: string | null
          id: string
          interview_questions: Json | null
          location: string | null
          requirements: string | null
          responsibilities: string | null
          salary_range: string | null
          skills: Json | null
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          custom_sections?: Json | null
          department?: string | null
          description?: string | null
          employment_type?: string | null
          id?: string
          interview_questions?: Json | null
          location?: string | null
          requirements?: string | null
          responsibilities?: string | null
          salary_range?: string | null
          skills?: Json | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          custom_sections?: Json | null
          department?: string | null
          description?: string | null
          employment_type?: string | null
          id?: string
          interview_questions?: Json | null
          location?: string | null
          requirements?: string | null
          responsibilities?: string | null
          salary_range?: string | null
          skills?: Json | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      jobs: {
        Row: {
          created_at: string
          created_by: string | null
          department: string | null
          description: string | null
          employment_type: string | null
          id: string
          location: string | null
          requirements: string | null
          responsibilities: string | null
          salary_range: string | null
          skills: Json | null
          status: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          department?: string | null
          description?: string | null
          employment_type?: string | null
          id?: string
          location?: string | null
          requirements?: string | null
          responsibilities?: string | null
          salary_range?: string | null
          skills?: Json | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          department?: string | null
          description?: string | null
          employment_type?: string | null
          id?: string
          location?: string | null
          requirements?: string | null
          responsibilities?: string | null
          salary_range?: string | null
          skills?: Json | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      kb_articles: {
        Row: {
          category: string | null
          content: string
          created_at: string
          id: string
          is_public: boolean | null
          title: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          content: string
          created_at?: string
          id?: string
          is_public?: boolean | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          content?: string
          created_at?: string
          id?: string
          is_public?: boolean | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      messaging_providers: {
        Row: {
          config: Json
          created_at: string
          id: string
          is_active: boolean
          is_primary: boolean
          name: string
          provider_type: string
          updated_at: string
        }
        Insert: {
          config?: Json
          created_at?: string
          id?: string
          is_active?: boolean
          is_primary?: boolean
          name: string
          provider_type?: string
          updated_at?: string
        }
        Update: {
          config?: Json
          created_at?: string
          id?: string
          is_active?: boolean
          is_primary?: boolean
          name?: string
          provider_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      messaging_rate_limits: {
        Row: {
          id: string
          message_count: number
          phone_e164: string
          window_start: string
        }
        Insert: {
          id?: string
          message_count?: number
          phone_e164: string
          window_start?: string
        }
        Update: {
          id?: string
          message_count?: number
          phone_e164?: string
          window_start?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          action_link: string | null
          candidate_id: string | null
          created_at: string
          id: string
          message: string
          read: boolean | null
          recipient_type: string
          title: string
          user_id: string | null
        }
        Insert: {
          action_link?: string | null
          candidate_id?: string | null
          created_at?: string
          id?: string
          message: string
          read?: boolean | null
          recipient_type?: string
          title: string
          user_id?: string | null
        }
        Update: {
          action_link?: string | null
          candidate_id?: string | null
          created_at?: string
          id?: string
          message?: string
          read?: boolean | null
          recipient_type?: string
          title?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notifications_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      offer_recommendations: {
        Row: {
          band_max: number | null
          band_min: number | null
          case_id: string
          created_at: string
          id: string
          reasoning_text: string | null
          status: string
          suggested_salary: number | null
          updated_at: string
        }
        Insert: {
          band_max?: number | null
          band_min?: number | null
          case_id: string
          created_at?: string
          id?: string
          reasoning_text?: string | null
          status?: string
          suggested_salary?: number | null
          updated_at?: string
        }
        Update: {
          band_max?: number | null
          band_min?: number | null
          case_id?: string
          created_at?: string
          id?: string
          reasoning_text?: string | null
          status?: string
          suggested_salary?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "offer_recommendations_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "hr_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      offers: {
        Row: {
          benefits_json: Json | null
          case_id: string
          contract_type: string | null
          created_at: string
          id: string
          joining_date: string | null
          offer_letter_url: string | null
          probation_period: string | null
          salary: number | null
          status: string
          updated_at: string
        }
        Insert: {
          benefits_json?: Json | null
          case_id: string
          contract_type?: string | null
          created_at?: string
          id?: string
          joining_date?: string | null
          offer_letter_url?: string | null
          probation_period?: string | null
          salary?: number | null
          status?: string
          updated_at?: string
        }
        Update: {
          benefits_json?: Json | null
          case_id?: string
          contract_type?: string | null
          created_at?: string
          id?: string
          joining_date?: string | null
          offer_letter_url?: string | null
          probation_period?: string | null
          salary?: number | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "offers_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "hr_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      otp_requests: {
        Row: {
          attempts: number
          created_at: string
          expires_at: string
          id: string
          otp_hash: string
          phone_e164: string
          resend_count: number
          status: string
          updated_at: string
        }
        Insert: {
          attempts?: number
          created_at?: string
          expires_at?: string
          id?: string
          otp_hash: string
          phone_e164: string
          resend_count?: number
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          expires_at?: string
          id?: string
          otp_hash?: string
          phone_e164?: string
          resend_count?: number
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          department: string | null
          email: string
          id: string
          name: string
          phone: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          department?: string | null
          email: string
          id?: string
          name: string
          phone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          department?: string | null
          email?: string
          id?: string
          name?: string
          phone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      psychometric_requirements: {
        Row: {
          answer_type: string
          answer_value: string | null
          created_at: string
          id: string
          question_key: string
          question_label: string
          requisition_id: string
        }
        Insert: {
          answer_type?: string
          answer_value?: string | null
          created_at?: string
          id?: string
          question_key: string
          question_label: string
          requisition_id: string
        }
        Update: {
          answer_type?: string
          answer_value?: string | null
          created_at?: string
          id?: string
          question_key?: string
          question_label?: string
          requisition_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "psychometric_requirements_requisition_id_fkey"
            columns: ["requisition_id"]
            isOneToOne: false
            referencedRelation: "requisitions"
            referencedColumns: ["id"]
          },
        ]
      }
      required_fields_rules: {
        Row: {
          ask_channel: string
          created_at: string
          field_key: string
          id: string
          required: boolean
          requisition_id: string | null
          scope_type: string
          template_id: string | null
          updated_at: string
        }
        Insert: {
          ask_channel?: string
          created_at?: string
          field_key: string
          id?: string
          required?: boolean
          requisition_id?: string | null
          scope_type?: string
          template_id?: string | null
          updated_at?: string
        }
        Update: {
          ask_channel?: string
          created_at?: string
          field_key?: string
          id?: string
          required?: boolean
          requisition_id?: string | null
          scope_type?: string
          template_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "required_fields_rules_requisition_id_fkey"
            columns: ["requisition_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      requisition_faqs: {
        Row: {
          answer: string
          created_at: string
          id: string
          question: string
          requisition_id: string | null
        }
        Insert: {
          answer: string
          created_at?: string
          id?: string
          question: string
          requisition_id?: string | null
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          question?: string
          requisition_id?: string | null
        }
        Relationships: []
      }
      requisitions: {
        Row: {
          budget_currency: string | null
          budget_max: number | null
          budget_min: number | null
          created_at: string
          department: string | null
          employment_type: string | null
          experience_level: string | null
          id: string
          job_id: string | null
          location: string | null
          org_name: string | null
          owner_id: string
          priority: string | null
          role_title: string
          status: string
          target_join_date: string | null
          updated_at: string
        }
        Insert: {
          budget_currency?: string | null
          budget_max?: number | null
          budget_min?: number | null
          created_at?: string
          department?: string | null
          employment_type?: string | null
          experience_level?: string | null
          id?: string
          job_id?: string | null
          location?: string | null
          org_name?: string | null
          owner_id: string
          priority?: string | null
          role_title: string
          status?: string
          target_join_date?: string | null
          updated_at?: string
        }
        Update: {
          budget_currency?: string | null
          budget_max?: number | null
          budget_min?: number | null
          created_at?: string
          department?: string | null
          employment_type?: string | null
          experience_level?: string | null
          id?: string
          job_id?: string | null
          location?: string | null
          org_name?: string | null
          owner_id?: string
          priority?: string | null
          role_title?: string
          status?: string
          target_join_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "requisitions_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      whatsapp_messages: {
        Row: {
          candidate_id: string | null
          created_at: string
          delivered_at: string | null
          direction: string
          error_message: string | null
          external_message_id: string | null
          id: string
          message_body: string | null
          metadata: Json | null
          phone_e164: string
          provider_id: string | null
          read_at: string | null
          sent_at: string | null
          status: string
          template_id: string | null
          updated_at: string
        }
        Insert: {
          candidate_id?: string | null
          created_at?: string
          delivered_at?: string | null
          direction?: string
          error_message?: string | null
          external_message_id?: string | null
          id?: string
          message_body?: string | null
          metadata?: Json | null
          phone_e164: string
          provider_id?: string | null
          read_at?: string | null
          sent_at?: string | null
          status?: string
          template_id?: string | null
          updated_at?: string
        }
        Update: {
          candidate_id?: string | null
          created_at?: string
          delivered_at?: string | null
          direction?: string
          error_message?: string | null
          external_message_id?: string | null
          id?: string
          message_body?: string | null
          metadata?: Json | null
          phone_e164?: string
          provider_id?: string | null
          read_at?: string | null
          sent_at?: string | null
          status?: string
          template_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_messages_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "messaging_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_messages_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_templates: {
        Row: {
          body_text: string
          category: string
          created_at: string
          footer_text: string | null
          header_text: string | null
          id: string
          language: string
          name: string
          provider_template_id: string | null
          status: string
          updated_at: string
          variables: Json | null
        }
        Insert: {
          body_text: string
          category?: string
          created_at?: string
          footer_text?: string | null
          header_text?: string | null
          id?: string
          language?: string
          name: string
          provider_template_id?: string | null
          status?: string
          updated_at?: string
          variables?: Json | null
        }
        Update: {
          body_text?: string
          category?: string
          created_at?: string
          footer_text?: string | null
          header_text?: string | null
          id?: string
          language?: string
          name?: string
          provider_template_id?: string | null
          status?: string
          updated_at?: string
          variables?: Json | null
        }
        Relationships: []
      }
      workflow_runs: {
        Row: {
          created_at: string
          error: string | null
          id: string
          latency_ms: number | null
          status: string
          workflow_id: string
        }
        Insert: {
          created_at?: string
          error?: string | null
          id?: string
          latency_ms?: number | null
          status?: string
          workflow_id: string
        }
        Update: {
          created_at?: string
          error?: string | null
          id?: string
          latency_ms?: number | null
          status?: string
          workflow_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workflow_runs_workflow_id_fkey"
            columns: ["workflow_id"]
            isOneToOne: false
            referencedRelation: "workflows"
            referencedColumns: ["id"]
          },
        ]
      }
      workflows: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_enabled: boolean
          name: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_enabled?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_enabled?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_candidate_id_for_user: { Args: { _user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role:
        | "requirement_owner"
        | "hr_head"
        | "recruiter"
        | "panel"
        | "hr_team"
        | "candidate"
        | "admin"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_role: [
        "requirement_owner",
        "hr_head",
        "recruiter",
        "panel",
        "hr_team",
        "candidate",
        "admin",
      ],
    },
  },
} as const

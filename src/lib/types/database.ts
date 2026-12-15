export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type PublicationStatus = "draft" | "published" | "archived";
export type CompletionStatus = "ongoing" | "completed" | "hiatus";
export type ThemeMode = "light" | "dark" | "sepia";
export type FontFamilyChoice = "serif" | "sans" | "dyslexic";
export type FontWeightChoice = "regular" | "medium";
export type LineHeightChoice = "compact" | "comfortable" | "relaxed";
export type TextAlignChoice = "left" | "justify";
export type ReadingWidthChoice = "narrow" | "normal" | "wide" | "full";
export type ReadingModeChoice = "classic" | "immersive";
export type PageStyleChoice = "scroll" | "book";
export type AtmosphereIntensityChoice = "off" | "subtle" | "full";

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "17.1";
  };
  public: {
    Tables: {
      bookmarks: {
        Row: {
          block_index: number;
          chapter_id: string;
          created_at: string;
          excerpt: string;
          id: string;
          note: string | null;
          position_offset: number;
          story_id: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          block_index?: number;
          chapter_id: string;
          created_at?: string;
          excerpt?: string;
          id?: string;
          note?: string | null;
          position_offset?: number;
          story_id: string;
          user_id: string;
        };
        Update: {
          block_index?: number;
          chapter_id?: string;
          created_at?: string;
          excerpt?: string;
          id?: string;
          note?: string | null;
          position_offset?: number;
          story_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "bookmarks_story_id_chapter_id_fkey";
            columns: ["story_id", "chapter_id"];
            isOneToOne: false;
            referencedRelation: "chapters";
            referencedColumns: ["story_id", "id"];
          },
          {
            foreignKeyName: "bookmarks_story_id_fkey";
            columns: ["story_id"];
            isOneToOne: false;
            referencedRelation: "stories";
            referencedColumns: ["id"];
          },
        ];
      };
      chapters: {
        Row: {
          chapter_number: number;
          content_markdown: string;
          created_at: string;
          id: string;
          published_at: string | null;
          story_id: string;
          summary: string | null;
          title: string;
          updated_at: string;
          word_count: number;
        };
        ComputedFields: never;
        Insert: {
          chapter_number: number;
          content_markdown: string;
          created_at?: string;
          id?: string;
          published_at?: string | null;
          story_id: string;
          summary?: string | null;
          title: string;
          updated_at?: string;
          word_count?: number;
        };
        Update: {
          chapter_number?: number;
          content_markdown?: string;
          created_at?: string;
          id?: string;
          published_at?: string | null;
          story_id?: string;
          summary?: string | null;
          title?: string;
          updated_at?: string;
          word_count?: number;
        };
        Relationships: [
          {
            foreignKeyName: "chapters_story_id_fkey";
            columns: ["story_id"];
            isOneToOne: false;
            referencedRelation: "stories";
            referencedColumns: ["id"];
          },
        ];
      };
      chapter_reads: {
        Row: {
          active_seconds: number;
          chapter_id: string;
          completed_at: string | null;
          first_read_at: string;
          last_read_at: string;
          max_progress: number;
          story_id: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          active_seconds?: number;
          chapter_id: string;
          completed_at?: string | null;
          first_read_at?: string;
          last_read_at?: string;
          max_progress?: number;
          story_id: string;
          user_id: string;
        };
        Update: {
          active_seconds?: number;
          chapter_id?: string;
          completed_at?: string | null;
          first_read_at?: string;
          last_read_at?: string;
          max_progress?: number;
          story_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "chapter_reads_story_id_chapter_id_fkey";
            columns: ["story_id", "chapter_id"];
            isOneToOne: false;
            referencedRelation: "chapters";
            referencedColumns: ["story_id", "id"];
          },
          {
            foreignKeyName: "chapter_reads_story_id_fkey";
            columns: ["story_id"];
            isOneToOne: false;
            referencedRelation: "stories";
            referencedColumns: ["id"];
          },
        ];
      };
      reader_preferences: {
        Row: {
          atmosphere_intensity: string;
          auto_advance_chapter: boolean;
          auto_open_summary: boolean;
          auto_scroll_adaptive: boolean;
          auto_scroll_wpm: number;
          font_family: string;
          font_size: number;
          font_weight: string;
          letter_spacing: number;
          line_height: string;
          page_style: string;
          reading_mode: string;
          reading_width: string;
          text_align: string;
          theme: string;
          updated_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          atmosphere_intensity?: string;
          auto_advance_chapter?: boolean;
          auto_open_summary?: boolean;
          auto_scroll_adaptive?: boolean;
          auto_scroll_wpm?: number;
          font_family?: string;
          font_size?: number;
          font_weight?: string;
          letter_spacing?: number;
          line_height?: string;
          page_style?: string;
          reading_mode?: string;
          reading_width?: string;
          text_align?: string;
          theme?: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          atmosphere_intensity?: string;
          auto_advance_chapter?: boolean;
          auto_open_summary?: boolean;
          auto_scroll_adaptive?: boolean;
          auto_scroll_wpm?: number;
          font_family?: string;
          font_size?: number;
          font_weight?: string;
          letter_spacing?: number;
          line_height?: string;
          page_style?: string;
          reading_mode?: string;
          reading_width?: string;
          text_align?: string;
          theme?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      reading_activity_daily: {
        Row: {
          active_seconds: number;
          activity_date: string;
          hourly_seconds: number[];
          id: string;
          sessions_count: number;
          story_id: string;
          updated_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          active_seconds?: number;
          activity_date: string;
          hourly_seconds?: number[];
          id?: string;
          sessions_count?: number;
          story_id: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          active_seconds?: number;
          activity_date?: string;
          hourly_seconds?: number[];
          id?: string;
          sessions_count?: number;
          story_id?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "reading_activity_daily_story_id_fkey";
            columns: ["story_id"];
            isOneToOne: false;
            referencedRelation: "stories";
            referencedColumns: ["id"];
          },
        ];
      };
      reading_progress: {
        Row: {
          block_index: number;
          chapter_id: string;
          chapter_progress: number;
          id: string;
          position_offset: number;
          story_id: string;
          updated_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          block_index?: number;
          chapter_id: string;
          chapter_progress?: number;
          id?: string;
          position_offset?: number;
          story_id: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          block_index?: number;
          chapter_id?: string;
          chapter_progress?: number;
          id?: string;
          position_offset?: number;
          story_id?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "reading_progress_story_id_chapter_id_fkey";
            columns: ["story_id", "chapter_id"];
            isOneToOne: false;
            referencedRelation: "chapters";
            referencedColumns: ["story_id", "id"];
          },
          {
            foreignKeyName: "reading_progress_story_id_fkey";
            columns: ["story_id"];
            isOneToOne: false;
            referencedRelation: "stories";
            referencedColumns: ["id"];
          },
        ];
      };
      stories: {
        Row: {
          completion_status: string;
          cover_url: string | null;
          created_at: string;
          genres: string[];
          id: string;
          publication_status: string;
          published_at: string | null;
          slug: string;
          synopsis: string;
          tags: string[];
          title: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          completion_status?: string;
          cover_url?: string | null;
          created_at?: string;
          genres?: string[];
          id?: string;
          publication_status?: string;
          published_at?: string | null;
          slug: string;
          synopsis?: string;
          tags?: string[];
          title: string;
          updated_at?: string;
        };
        Update: {
          completion_status?: string;
          cover_url?: string | null;
          created_at?: string;
          genres?: string[];
          id?: string;
          publication_status?: string;
          published_at?: string | null;
          slug?: string;
          synopsis?: string;
          tags?: string[];
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      story_companions: {
        Row: {
          data: Json;
          story_id: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          data?: Json;
          story_id: string;
          updated_at?: string;
        };
        Update: {
          data?: Json;
          story_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "story_companions_story_id_fkey";
            columns: ["story_id"];
            isOneToOne: true;
            referencedRelation: "stories";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      record_reading_activity: {
        Args: {
          p_activity_date: string;
          p_chapter_id: string;
          p_chapter_progress?: number;
          p_hour: number;
          p_seconds: number;
          p_session_inc?: number;
          p_story_id: string;
        };
        Returns: undefined;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

export type StoryRow = Database["public"]["Tables"]["stories"]["Row"];
export type ChapterRow = Database["public"]["Tables"]["chapters"]["Row"];
export type ReadingProgressRow = Database["public"]["Tables"]["reading_progress"]["Row"];
export type BookmarkRow = Database["public"]["Tables"]["bookmarks"]["Row"];
export type ReaderPreferencesRow = Database["public"]["Tables"]["reader_preferences"]["Row"];
export type StoryCompanionRow = Database["public"]["Tables"]["story_companions"]["Row"];
export type ReadingActivityDailyRow =
  Database["public"]["Tables"]["reading_activity_daily"]["Row"];
export type ChapterReadRow = Database["public"]["Tables"]["chapter_reads"]["Row"];

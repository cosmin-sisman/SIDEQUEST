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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      badges: {
        Row: {
          colour: string | null
          data: NonNullable<Json>
          description: string | null
          icon: string | null
          id: string
          name: string
          sort: number | null
        }
        ComputedFields: never
        Insert: {
          colour?: string | null
          data?: NonNullable<Json>
          description?: string | null
          icon?: string | null
          id: string
          name: string
          sort?: number | null
        }
        Update: {
          colour?: string | null
          data?: NonNullable<Json>
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          sort?: number | null
        }
        Relationships: []
      }
      completions: {
        Row: {
          created_at: string
          fan_id: string
          id: string
          period: string
          proof: NonNullable<Json>
          quest_id: string
          reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          score: number | null
          status: string
          step_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fan_id: string
          id?: string
          period?: string
          proof?: NonNullable<Json>
          quest_id: string
          reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          score?: number | null
          status: string
          step_id: string
        }
        Update: {
          created_at?: string
          fan_id?: string
          id?: string
          period?: string
          proof?: NonNullable<Json>
          quest_id?: string
          reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          score?: number | null
          status?: string
          step_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "completions_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "completions_quest_id_fkey"
            columns: ["quest_id"]
            isOneToOne: false
            referencedRelation: "quests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "completions_step_id_fkey"
            columns: ["step_id"]
            isOneToOne: false
            referencedRelation: "quest_steps"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          city: string | null
          created_at: string
          data: NonNullable<Json>
          description: string | null
          ends_at: string | null
          id: string
          img: string | null
          kind: string | null
          name: string
          organizer: string | null
          starts_at: string | null
          status: string
          venue: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          created_at?: string
          data?: NonNullable<Json>
          description?: string | null
          ends_at?: string | null
          id: string
          img?: string | null
          kind?: string | null
          name: string
          organizer?: string | null
          starts_at?: string | null
          status?: string
          venue?: string | null
        }
        Update: {
          city?: string | null
          created_at?: string
          data?: NonNullable<Json>
          description?: string | null
          ends_at?: string | null
          id?: string
          img?: string | null
          kind?: string | null
          name?: string
          organizer?: string | null
          starts_at?: string | null
          status?: string
          venue?: string | null
        }
        Relationships: []
      }
      fan_badges: {
        Row: {
          badge_id: string
          earned_at: string
          fan_id: string
        }
        ComputedFields: never
        Insert: {
          badge_id: string
          earned_at?: string
          fan_id: string
        }
        Update: {
          badge_id?: string
          earned_at?: string
          fan_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fan_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_badges_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
        ]
      }
      fans: {
        Row: {
          city: string | null
          colour: string
          connections: NonNullable<Json>
          created_at: string
          delete_after: string | null
          first_name: string
          id: string
          invite_code: string
          invited_by: string | null
          last_name: string | null
          last_quest_day: string | null
          onboarded: boolean
          permissions: NonNullable<Json>
          points: number
          season_xp: number
          settings: NonNullable<Json>
          status: string
          streak: number
          streak_freezes: number
          tastes: string[]
          xp: number
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          colour?: string
          connections?: NonNullable<Json>
          created_at?: string
          delete_after?: string | null
          first_name?: string
          id: string
          invite_code?: string
          invited_by?: string | null
          last_name?: string | null
          last_quest_day?: string | null
          onboarded?: boolean
          permissions?: NonNullable<Json>
          points?: number
          season_xp?: number
          settings?: NonNullable<Json>
          status?: string
          streak?: number
          streak_freezes?: number
          tastes?: string[]
          xp?: number
        }
        Update: {
          city?: string | null
          colour?: string
          connections?: NonNullable<Json>
          created_at?: string
          delete_after?: string | null
          first_name?: string
          id?: string
          invite_code?: string
          invited_by?: string | null
          last_name?: string | null
          last_quest_day?: string | null
          onboarded?: boolean
          permissions?: NonNullable<Json>
          points?: number
          season_xp?: number
          settings?: NonNullable<Json>
          status?: string
          streak?: number
          streak_freezes?: number
          tastes?: string[]
          xp?: number
        }
        Relationships: [
          {
            foreignKeyName: "fans_invited_by_fkey"
            columns: ["invited_by"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
        ]
      }
      feed: {
        Row: {
          colour: string | null
          created_at: string
          event_id: string | null
          first_name: string | null
          id: number
          kind: string
          meta: NonNullable<Json>
          text: string
        }
        ComputedFields: never
        Insert: {
          colour?: string | null
          created_at?: string
          event_id?: string | null
          first_name?: string | null
          id?: never
          kind: string
          meta?: NonNullable<Json>
          text: string
        }
        Update: {
          colour?: string | null
          created_at?: string
          event_id?: string | null
          first_name?: string | null
          id?: never
          kind?: string
          meta?: NonNullable<Json>
          text?: string
        }
        Relationships: []
      }
      feedback: {
        Row: {
          created_at: string
          fan_id: string | null
          id: number
          message: string | null
          page: string | null
          rating: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fan_id?: string | null
          id?: never
          message?: string | null
          page?: string | null
          rating?: number | null
        }
        Update: {
          created_at?: string
          fan_id?: string | null
          id?: never
          message?: string | null
          page?: string | null
          rating?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "feedback_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
        ]
      }
      flags: {
        Row: {
          created_at: string
          decided_at: string | null
          decided_by: string | null
          detail: string | null
          fan_id: string
          fan_reply: string | null
          id: string
          rule: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          detail?: string | null
          fan_id: string
          fan_reply?: string | null
          id?: string
          rule: string
          status?: string
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          detail?: string | null
          fan_id?: string
          fan_reply?: string | null
          id?: string
          rule?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "flags_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
        ]
      }
      friendships: {
        Row: {
          created_at: string
          fan_id: string
          friend_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fan_id: string
          friend_id: string
        }
        Update: {
          created_at?: string
          fan_id?: string
          friend_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "friendships_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "friendships_friend_id_fkey"
            columns: ["friend_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
        ]
      }
      inbox: {
        Row: {
          body: string | null
          created_at: string
          fan_id: string | null
          href: string | null
          id: number
          kind: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          fan_id?: string | null
          href?: string | null
          id?: never
          kind?: string | null
          title: string
        }
        Update: {
          body?: string | null
          created_at?: string
          fan_id?: string | null
          href?: string | null
          id?: never
          kind?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "inbox_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
        ]
      }
      inbox_reads: {
        Row: {
          fan_id: string
          inbox_id: number
        }
        ComputedFields: never
        Insert: {
          fan_id: string
          inbox_id: number
        }
        Update: {
          fan_id?: string
          inbox_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "inbox_reads_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inbox_reads_inbox_id_fkey"
            columns: ["inbox_id"]
            isOneToOne: false
            referencedRelation: "inbox"
            referencedColumns: ["id"]
          },
        ]
      }
      ledger: {
        Row: {
          created_at: string
          delta: number
          fan_id: string
          id: number
          kind: string
          reason: string
          ref: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delta: number
          fan_id: string
          id?: never
          kind: string
          reason: string
          ref?: string | null
        }
        Update: {
          created_at?: string
          delta?: number
          fan_id?: string
          id?: never
          kind?: string
          reason?: string
          ref?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ledger_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
        ]
      }
      live_moments: {
        Row: {
          artist: string | null
          created_at: string
          ends_at: string
          event_id: string | null
          id: string
          quest_id: string | null
          started_by: string | null
          starts_at: string
          title: string
        }
        ComputedFields: never
        Insert: {
          artist?: string | null
          created_at?: string
          ends_at: string
          event_id?: string | null
          id?: string
          quest_id?: string | null
          started_by?: string | null
          starts_at?: string
          title: string
        }
        Update: {
          artist?: string | null
          created_at?: string
          ends_at?: string
          event_id?: string | null
          id?: string
          quest_id?: string | null
          started_by?: string | null
          starts_at?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_moments_quest_id_fkey"
            columns: ["quest_id"]
            isOneToOne: false
            referencedRelation: "quests"
            referencedColumns: ["id"]
          },
        ]
      }
      places: {
        Row: {
          brand: string | null
          data: NonNullable<Json>
          density: string | null
          event_id: string | null
          id: string
          img: string | null
          kind: string
          lat: number | null
          lng: number | null
          map_x: number | null
          map_y: number | null
          name: string
          radius_m: number | null
        }
        ComputedFields: never
        Insert: {
          brand?: string | null
          data?: NonNullable<Json>
          density?: string | null
          event_id?: string | null
          id: string
          img?: string | null
          kind?: string
          lat?: number | null
          lng?: number | null
          map_x?: number | null
          map_y?: number | null
          name: string
          radius_m?: number | null
        }
        Update: {
          brand?: string | null
          data?: NonNullable<Json>
          density?: string | null
          event_id?: string | null
          id?: string
          img?: string | null
          kind?: string
          lat?: number | null
          lng?: number | null
          map_x?: number | null
          map_y?: number | null
          name?: string
          radius_m?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "places_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      quest_completions: {
        Row: {
          completed_at: string
          fan_id: string
          period: string
          points: number
          quest_id: string
          ticket_id: string | null
          xp: number
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          fan_id: string
          period?: string
          points?: number
          quest_id: string
          ticket_id?: string | null
          xp?: number
        }
        Update: {
          completed_at?: string
          fan_id?: string
          period?: string
          points?: number
          quest_id?: string
          ticket_id?: string | null
          xp?: number
        }
        Relationships: [
          {
            foreignKeyName: "quest_completions_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quest_completions_quest_id_fkey"
            columns: ["quest_id"]
            isOneToOne: false
            referencedRelation: "quests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quest_completions_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      quest_steps: {
        Row: {
          config: NonNullable<Json>
          id: string
          idx: number
          img: string | null
          place_id: string | null
          proof_type: string
          quest_id: string
          summary: string | null
          title: string
          xp: number
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          id: string
          idx?: number
          img?: string | null
          place_id?: string | null
          proof_type: string
          quest_id: string
          summary?: string | null
          title: string
          xp?: number
        }
        Update: {
          config?: NonNullable<Json>
          id?: string
          idx?: number
          img?: string | null
          place_id?: string | null
          proof_type?: string
          quest_id?: string
          summary?: string | null
          title?: string
          xp?: number
        }
        Relationships: [
          {
            foreignKeyName: "quest_steps_place_id_fkey"
            columns: ["place_id"]
            isOneToOne: false
            referencedRelation: "places"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quest_steps_quest_id_fkey"
            columns: ["quest_id"]
            isOneToOne: false
            referencedRelation: "quests"
            referencedColumns: ["id"]
          },
        ]
      }
      quests: {
        Row: {
          anti_cheat: NonNullable<Json>
          brand: string | null
          created_at: string
          created_by: string | null
          data: NonNullable<Json>
          ends_at: string | null
          event_id: string | null
          featured: boolean
          form: string
          id: string
          img: string | null
          on_fail: NonNullable<Json>
          points: number
          requires: NonNullable<Json>
          reward_id: string | null
          sort: number | null
          starts_at: string | null
          status: string
          story: string | null
          summary: string | null
          title: string
          xp: number
        }
        ComputedFields: never
        Insert: {
          anti_cheat?: NonNullable<Json>
          brand?: string | null
          created_at?: string
          created_by?: string | null
          data?: NonNullable<Json>
          ends_at?: string | null
          event_id?: string | null
          featured?: boolean
          form: string
          id: string
          img?: string | null
          on_fail?: NonNullable<Json>
          points?: number
          requires?: NonNullable<Json>
          reward_id?: string | null
          sort?: number | null
          starts_at?: string | null
          status?: string
          story?: string | null
          summary?: string | null
          title: string
          xp?: number
        }
        Update: {
          anti_cheat?: NonNullable<Json>
          brand?: string | null
          created_at?: string
          created_by?: string | null
          data?: NonNullable<Json>
          ends_at?: string | null
          event_id?: string | null
          featured?: boolean
          form?: string
          id?: string
          img?: string | null
          on_fail?: NonNullable<Json>
          points?: number
          requires?: NonNullable<Json>
          reward_id?: string | null
          sort?: number | null
          starts_at?: string | null
          status?: string
          story?: string | null
          summary?: string | null
          title?: string
          xp?: number
        }
        Relationships: [
          {
            foreignKeyName: "quests_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quests_reward_id_fkey"
            columns: ["reward_id"]
            isOneToOne: false
            referencedRelation: "rewards"
            referencedColumns: ["id"]
          },
        ]
      }
      rewards: {
        Row: {
          brand: string | null
          cost_points: number | null
          created_at: string
          data: NonNullable<Json>
          description: string | null
          event_id: string | null
          fallback_points: number | null
          held: number
          hold_minutes: number | null
          id: string
          img: string | null
          kind: string
          name: string
          pickup_place_id: string | null
          sort: number | null
          status: string
          stock: number | null
          stock_total: number | null
        }
        ComputedFields: never
        Insert: {
          brand?: string | null
          cost_points?: number | null
          created_at?: string
          data?: NonNullable<Json>
          description?: string | null
          event_id?: string | null
          fallback_points?: number | null
          held?: number
          hold_minutes?: number | null
          id: string
          img?: string | null
          kind?: string
          name: string
          pickup_place_id?: string | null
          sort?: number | null
          status?: string
          stock?: number | null
          stock_total?: number | null
        }
        Update: {
          brand?: string | null
          cost_points?: number | null
          created_at?: string
          data?: NonNullable<Json>
          description?: string | null
          event_id?: string | null
          fallback_points?: number | null
          held?: number
          hold_minutes?: number | null
          id?: string
          img?: string | null
          kind?: string
          name?: string
          pickup_place_id?: string | null
          sort?: number | null
          status?: string
          stock?: number | null
          stock_total?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "rewards_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rewards_pickup_place_id_fkey"
            columns: ["pickup_place_id"]
            isOneToOne: false
            referencedRelation: "places"
            referencedColumns: ["id"]
          },
        ]
      }
      schedule: {
        Row: {
          artist: string
          data: NonNullable<Json>
          ends_at: string | null
          event_id: string | null
          genre: string | null
          id: string
          img: string | null
          stage: string | null
          starts_at: string | null
        }
        ComputedFields: never
        Insert: {
          artist: string
          data?: NonNullable<Json>
          ends_at?: string | null
          event_id?: string | null
          genre?: string | null
          id: string
          img?: string | null
          stage?: string | null
          starts_at?: string | null
        }
        Update: {
          artist?: string
          data?: NonNullable<Json>
          ends_at?: string | null
          event_id?: string | null
          genre?: string | null
          id?: string
          img?: string | null
          stage?: string | null
          starts_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "schedule_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      staff: {
        Row: {
          artist: string | null
          brand: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          org: string | null
          pin: string | null
          role: string
          stand_code: string | null
          stand_place_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          artist?: string | null
          brand?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          org?: string | null
          pin?: string | null
          role: string
          stand_code?: string | null
          stand_place_id?: string | null
          user_id?: string | null
        }
        Update: {
          artist?: string | null
          brand?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          org?: string | null
          pin?: string | null
          role?: string
          stand_code?: string | null
          stand_place_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "staff_stand_place_id_fkey"
            columns: ["stand_place_id"]
            isOneToOne: false
            referencedRelation: "places"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          code: string
          created_at: string
          expires_at: string | null
          fan_id: string
          id: string
          quest_id: string | null
          redeemed_at: string | null
          redeemed_by: string | null
          reward_id: string
          source: string
          stand: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at?: string | null
          fan_id: string
          id?: string
          quest_id?: string | null
          redeemed_at?: string | null
          redeemed_by?: string | null
          reward_id: string
          source?: string
          stand?: string | null
          status?: string
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string | null
          fan_id?: string
          id?: string
          quest_id?: string | null
          redeemed_at?: string | null
          redeemed_by?: string | null
          reward_id?: string
          source?: string
          stand?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "tickets_fan_id_fkey"
            columns: ["fan_id"]
            isOneToOne: false
            referencedRelation: "fans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_quest_id_fkey"
            columns: ["quest_id"]
            isOneToOne: false
            referencedRelation: "quests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_reward_id_fkey"
            columns: ["reward_id"]
            isOneToOne: false
            referencedRelation: "rewards"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      award: {
        Args: {
          p_fan: string
          p_points: number
          p_reason: string
          p_ref?: string
          p_xp: number
        }
        Returns: {
          city: string | null
          colour: string
          connections: NonNullable<Json>
          created_at: string
          delete_after: string | null
          first_name: string
          id: string
          invite_code: string
          invited_by: string | null
          last_name: string | null
          last_quest_day: string | null
          onboarded: boolean
          permissions: NonNullable<Json>
          points: number
          season_xp: number
          settings: NonNullable<Json>
          status: string
          streak: number
          streak_freezes: number
          tastes: string[]
          xp: number
        }
        SetofOptions: {
          from: "*"
          to: "fans"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      issue_ticket: {
        Args: {
          p_fan: string
          p_quest?: string
          p_reward: string
          p_source: string
        }
        Returns: {
          code: string
          created_at: string
          expires_at: string | null
          fan_id: string
          id: string
          quest_id: string | null
          redeemed_at: string | null
          redeemed_by: string | null
          reward_id: string
          source: string
          stand: string | null
          status: string
        }
        SetofOptions: {
          from: "*"
          to: "tickets"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      redeem_ticket: {
        Args: { p_by: string; p_code: string; p_stand?: string }
        Returns: Json
      }
      spend_points: {
        Args: {
          p_cost: number
          p_fan: string
          p_reason: string
          p_ref?: string
        }
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const

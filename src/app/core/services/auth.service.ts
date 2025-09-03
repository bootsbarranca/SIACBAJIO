import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { SupabaseService } from './supabase.service';
import { User } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userSubject = new BehaviorSubject<User | null>(null);
  public user$ = this.userSubject.asObservable();

  constructor(private supabase: SupabaseService) {
    this.initializeAuth();
  }

  private async initializeAuth() {
    const user = await this.supabase.getCurrentUser();
    this.userSubject.next(user);

    this.supabase.auth.onAuthStateChange((event, session) => {
      this.userSubject.next(session?.user || null);
    });
  }

  async signIn(email: string, password: string) {
    const { data, error } = await this.supabase.signIn(email, password);
    if (data.user) {
      this.userSubject.next(data.user);
    }
    return { data, error };
  }

  async signUp(email: string, password: string) {
    const { data, error } = await this.supabase.signUp(email, password);
    return { data, error };
  }

  async signOut() {
    const { error } = await this.supabase.signOut();
    if (!error) {
      this.userSubject.next(null);
    }
    return { error };
  }

  get currentUser() {
    return this.userSubject.value;
  }

  get isAuthenticated() {
    return !!this.userSubject.value;
  }
}
'use server';

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { supabaseServer } from './supabase/server'
import { supabaseClient } from './supabase/client';

export async function login(formData: FormData) {
  const authClient = await supabaseServer()

  const data = {
    email: formData.get('loginField') as string,
    password: formData.get('password') as string,
  }

  const { error } = await authClient.auth.signInWithPassword(data)

  if (error) {
    redirect('/error')
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

export async function signup(formData: FormData) {
  const authClient = await supabaseServer()

  const data = {
    password: formData.get('password') as string,
    email: formData.get('email') as string,
    options: {
      data: {
        username: formData.get('username') as string,
        first_name: formData.get('firstName') as string,
        last_name: formData.get('lastName') as string,
        university: formData.get('university') as string,
      }
    }
  }

  const { error } = await authClient.auth.signUp(data)

  if (error) {
    redirect('/error')
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

export const checkUserNameAvailability = async (userName: string) => {
    try {
        const { data, error } = await supabaseClient
            .from('profiles')
            .select('id')
            .eq('username', userName)
            .maybeSingle();

        if (error) throw error;

        return !data;
    } catch (error) {
        console.error('Error checking username availability:', error);
        throw error;
    }
};
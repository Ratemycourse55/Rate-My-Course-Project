'use server';

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { supabaseServer } from '@/lib/supabase/server'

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
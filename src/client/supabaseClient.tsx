import { supabase } from '../lib/supabase';

export async function fetchData() {
    const { data, error } = await supabase.from('users').select('*');
    if (error) return (error);
    else return (data);
}

export async function registerUser(email: string, password: string) {

    console.log(email, password)

    const { error } = await supabase.auth.signUp({ email, password })

    if (error) return { status: 0, error: error }
    else return { status: 1, message: 'Done' }
}

type User = {
    name: string,
    email: string,
    role: string,
    password: string
}

export async function signInWithEmail(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (error) return { status: 0, error: error }
    else return { status: 1, message: 'Login Successful!' }
}

export async function insertUserDB(user: User) {

    console.log('in user db')
    const { data, error } = await supabase
        .from('users')
        .insert([
            { name: user.name, role: user.role, email: user.email, password: user.password },
        ])
        .select()

    if (error) return ({ status: 0, error: error })
    else return ({ status: 1, message: 'User data stored in DB' })
}


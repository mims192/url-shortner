import supabase from "./supabase";

export async function login({email,password}){
   const {data,error}= await supabase.auth.signInWithPassword({
        email,
        password,
    })
    if(error) throw new Error(error.message)
    return data;
}

export async function getcurrentuser(){
    const {data:session ,error}=await supabase.auth.getSession()
    if(!session.session) return null;
    if(error) throw new Error(error.message);
    return session.session?.user;
}

export async function logout() {
    const {error}=await supabase.auth.signOut();
      if(error) throw new Error(error.message);
    
}
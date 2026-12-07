import {createContext,useContext,useState} from 'react';
const AuthContext=createContext(null);
export function AuthProvider({children}){
 const [session,setSession]=useState(()=>{try{return JSON.parse(sessionStorage.getItem('tasktrack-demo'))}catch{return null}});
 function login(name,email){const next={user:{name,email},token:'demo-token-not-a-real-jwt'};sessionStorage.setItem('tasktrack-demo',JSON.stringify(next));setSession(next)}
 function logout(){sessionStorage.removeItem('tasktrack-demo');setSession(null)}
 return <AuthContext.Provider value={{user:session?.user,token:session?.token,login,logout}}>{children}</AuthContext.Provider>
}
export const useAuth=()=>useContext(AuthContext);

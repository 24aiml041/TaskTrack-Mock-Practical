import {NavLink,useNavigate} from 'react-router-dom';
import {useAuth} from '../AuthContext';
export default function NavBar(){const {user,logout}=useAuth();const navigate=useNavigate();return <header><strong className="brand">TaskTrack</strong><nav>{(user?['tasks','dashboard','activity']:['login','register']).map(page=><NavLink key={page} to={'/'+page}>{page}</NavLink>)}</nav>{user&&<div className="account"><span>{user.name}</span><button className="secondary" onClick={()=>{logout();navigate('/login')}}>Logout</button></div>}</header>}

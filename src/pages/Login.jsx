import {loginRequest} from '../services/authService';
import {Link} from "react-router-dom";

function Login(){
    return(
        <div>
            <h1>Login Page</h1>
            <form>
                <label form="username">Username:</label>
                <input type="text" id="username" name="username" required />

                <label form="password">Password:</label>
                <input type="password" id="password" name="password" required />

                <button type="submit" onSubmit={()=>loginRequest(username,password)}>Login</button>
            </form>
<Link to={'/register'}></Link>
        </div>
    )

}
const username=document.getElementById("username");
const password=document.getElementById("password");
export default Login;
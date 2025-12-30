import {registerRequest} from "../services/authService.js";
 function Register(){
    return(
        <div>
            <h1>Register Page</h1>
            <form>
                <label form="name">Name:</label>
                <input type="text" id="name" name="name" required />

                <label form="password">Password:</label>
                <input type="password" id="password" name="password" required />

                <button type="submit" onSubmit={()=>registerRequest(name,password)}>Register</button>
            </form>
        </div>

    )

}
const name=document.getElementById("name");
const password=document.getElementById("password");
export default Register;
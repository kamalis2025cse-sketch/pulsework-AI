
import React from "react";
import { useForm } from 'react-hook-form'
import { Link } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

let schema = z.object(
    {
        email: z.string().email("Enter a valid email"),
        password: z.string().min(8, "Password should be minimum 8 characters").regex(/[A-Z]/, "Password should contain one uppercase character").regex(/[0-9]/, "Password should contain at least one digit")
    }
)

function Login() {
    let {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm(
        { resolver: zodResolver(schema) }
    );

    function loginUser(data) {
        console.log(data)
        alert("Logged In Successfully")
    }

    return (
        <>
            <h1>Login</h1>
            <form onSubmit={handleSubmit(loginUser)}>
                <label>Email:</label>
                <input type="email" placeholder="Enter email" {...register("email")} />

                <label>Password:</label>
                <input type="password" placeholder="Enter password" {...register("password")} />

                <p>{errors.email?.message}</p>
                <p>{errors.password?.message}</p>

                <button type='submit'>Submit</button>

                <p>Don't have an account?
                    <Link to="/register"> Register</Link>
                </p>
            </form>
        </>
    )
}

export default Login;

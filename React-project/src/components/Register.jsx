
import React from "react";
import { Link } from "react-router-dom";
import { useForm } from 'react-hook-form'
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

let schema = z.object(
    {
        name: z.string().min(4, "Min Char should be 4"),
        email: z.string().email("Enter a valid email"),
        age: z.string().min(1, "Age is required"),
        password: z.string().min(8, "Password should be minimum 8 characters").regex(/[A-Z]/, "Password should contain one uppercase character").regex(/[0-9]/, "Password should contain at least one digit")
    }
)

function Register() {
    let {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm(
        { resolver: zodResolver(schema) }
    );

    function registerUser(data) {
        console.log(data)
        alert("User Created Successfully")
    }

    return (
        <>
            <h1>Register</h1>
            <form onSubmit={handleSubmit(registerUser)}>
                <label>Name:</label>
                <input type="text" placeholder="Enter Name" {...register("name")} />

                <label>Email:</label>
                <input type="email" placeholder="Enter email" {...register("email")} />

                <label>Age:</label>
                <input type="number" placeholder="Enter your age" {...register("age")} />

                <label>Password:</label>
                <input type="password" placeholder="Enter password" {...register("password")} />

                <p>{errors.name?.message}</p>
                <p>{errors.email?.message}</p>
                <p>{errors.age?.message}</p>
                <p>{errors.password?.message}</p>

                <button type='submit'>Submit</button>

                <p>
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>
            </form>
        </>
    )
}

export default Register;

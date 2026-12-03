'use client';
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";



const SignupPage = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] =useState("");
    const handleSignup = async(e)=>{
        e.preventDefault();
        const {data, error} = await authClient.signUp.email({
            name,
            email,
            password,
        })
        if(error){
            // console.log('Signup Error:', error.message);
            toast.error(error.message);
            return;
        }
        //console.log('signup successful:', data);
        toast.success("Account created successfully!");
        console.log('Signup successful');
    }
    return (
      <section className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
          <h1 className="mb-2 text-center text-3xl font-bold text-gray-900">
            Create Account
          </h1>

          <p className="mb-8 text-center text-gray-500">
            Join SunCart and start shopping!
          </p>

          <form className="space-y-5" onSubmit={handleSignup}>
            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e)=> setName(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e)=> setEmail(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e)=> setPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              Create Account
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-green-600 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </section>
    );
};

export default SignupPage;
'use client';

import {  useState } from "react";


const NewsletterSection = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const handleSubscribe = async(e)=>{
        e.preventDefault();
        try{
            setLoading(true);
            setMessage("");
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/subscribers`,{
                method: "POSt",
                headers:{
                    "content-type":"application/json",   
                },
                body: JSON.stringify({email}),
            });
            const data = await res.json();

            if(!res.ok){
                throw new Error(data.message);
            }
            setMessage(data.message);
            setMessageType('success');
            setEmail("");

        }
        catch(error){
                setMessage(error.message);
                setMessageType("error");
        } finally{
            setLoading(false);
        }
    }
    return (
      <section className="bg-green-50 px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Subscribe to Our Newsletter
          </h2>

          <p className="mt-3 text-gray-600">
            Get updates about our latest summer collections and exclusive
            offers.
          </p>
          <form
            onSubmit={handleSubscribe}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-600"
            />

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800 disabled:opacity-50"
            >
              {loading ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
          {message && (
            <p
              className={`mt-3 text-sm font-medium ${
                messageType === "success" ? "text-green-700" : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}
        </div>
      </section>
    );
};

export default NewsletterSection;
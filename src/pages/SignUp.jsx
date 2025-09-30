import React, { useEffect, useState } from "react";
import { UserContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


const SignUp = () => {
  const {  user, registerWithEmail } = UserContext();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);


    const handleEmailSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        if (!email || !password) {
          setError("Please provide both email and password.");
          setLoading(false);
          return;
        }
        try {
            await registerWithEmail(email, password);
        } catch (err) {
          console.error(err);
          setError(err?.message || "Email sign-in failed");
        } finally {
          setLoading(false);
        }
      };
      useEffect(() => {
        if (user != null) {
          navigate("/account");
        }
      }, [user]);

  return (
    <div className="min-h-screen flex flex-col justify-center bg-gray-50">
      <div data-aos="fade-down" className="w-[340px] h-[400px] m-auto py-2 flex flex-col gap-2 items-center border-0 p-8 rounded-2xl shadow-lg opacity-90 mt-30 bg-white">
        <h1 className="font-serif text-center text-3xl font-bold py-6">
          Create Account
        </h1>
        <form
          onSubmit={handleEmailSubmit}
          className="flex flex-col items-center justify-between  w-full"
        >
          <input
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border-50-gray rounded-2xl bg-gray-100 p-2 w-full focus:outline-none "
            type="email"
            placeholder=" Email"
            autoComplete="email"
            inputMode="email"
            value={email}
          />
          <input
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border-50-gray rounded-2xl bg-gray-100 p-2 mt-3 w-full focus:outline-none"
            type="password"
            placeholder=" Password"
            value={password}
          />
          <button
            type="submit"
            className=" py-3 px-7 my-5 rounded-full bg-blue-600 text-white disabled:opacity-60 cursor-pointer "
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : "Sign up"}
          </button>
        </form>
        <div className="mt-4 text-center">
          <button
            className="text-sm  my-2 cursor-pointer font-serif"
            onClick={() => navigate("/signin")}
          >
          Already have an account? Sign in
          </button>
        </div>
        <div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;

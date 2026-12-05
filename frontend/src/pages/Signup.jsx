import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signUpSchema } from "../validation/auth.js";
import { validate } from "../validation/validate.js";
import API_BASE_URL from "../utils/api.js";

const Signup = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [apiError, setApiError] = useState("");

  async function signupUser(e) {
    e.preventDefault();

    setNameError("");
    setEmailError("");
    setPasswordError("");
    setApiError("");
    setSuccessMessage("");

    const result = validate(signUpSchema, {
      name,
      email,
      password,
    });

    if (!result.success) {
      result.error.issues.forEach((obj) => {
        if (obj.path[0] === "name") {
          setNameError(obj.message);
        } else if (obj.path[0] === "email") {
          setEmailError(obj.message);
        } else if (obj.path[0] === "password") {
          setPasswordError(obj.message);
        }
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        body: JSON.stringify({
          name,
          email,
          password,
        }),
        headers: {
          "Content-type": "application/json; charset=UTF-8",
        },
      });

      const data = await response.json();

      if (!response.ok) {
        setApiError(data.error);
        return;
      }

      setName("");
      setEmail("");
      setPassword("");

      setSuccessMessage("Account created successfully.");

      navigate("/auth/login");
    } catch (error) {
      setApiError("Unable to connect to the server. Please try again.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[75vh] w-full max-w-md items-center justify-center">
      <div className="w-full rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
        {/* Branding */}

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary text-2xl font-bold text-white">
            ✓
          </div>

          <h1 className="mb-2 text-2xl font-bold text-text-primary">
            Create Account
          </h1>

          <p className="text-sm text-text-secondary">
            Get started with your personal task manager.
          </p>
        </div>

        {/* Signup Form */}

        <form onSubmit={signupUser} className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              Full Name
            </label>

            <input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary focus:border-primary focus:outline-none"
            />

            {nameError && (
              <p className="mt-1 text-sm text-danger">{nameError}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary focus:border-primary focus:outline-none"
            />

            {emailError && (
              <p className="mt-1 text-sm text-danger">{emailError}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              autoComplete="new-password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary focus:border-primary focus:outline-none"
            />

            {passwordError && (
              <p className="mt-1 text-sm text-danger">{passwordError}</p>
            )}
          </div>

          {apiError && (
            <p
              className="rounded-lg bg-danger/10 p-3 text-sm text-danger"
              role="alert"
            >
              {apiError}
            </p>
          )}

          {successMessage && (
            <p className="text-sm text-success">{successMessage}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-primary py-3 font-medium text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        {/* Login Navigation */}

        <p className="mt-6 text-center text-sm text-text-secondary">
          Already have an account?{" "}
          <Link
            to="/auth/login"
            className="font-semibold text-primary hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;

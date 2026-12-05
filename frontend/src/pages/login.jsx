import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext.jsx";
import { signInSchema } from "../validation/auth.js";
import { validate } from "../validation/validate.js";
import API_BASE_URL from "../utils/api.js";

const Login = () => {
  const navigate = useNavigate();
  const { tokenSetup } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [apiError, setApiError] = useState("");

  async function loginUser(e) {
    e.preventDefault();

    setEmailError("");
    setPasswordError("");
    setApiError("");
    setSuccessMessage("");

    const result = validate(signInSchema, {
      email,
      password,
    });

    if (!result.success) {
      result.error.issues.forEach((obj) => {
        if (obj.path[0] === "email") {
          setEmailError(obj.message);
        } else if (obj.path[0] === "password") {
          setPasswordError(obj.message);
        }
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: {
          "Content-type": "application/json; charset=UTF-8",
        },
      });

      const data = await response.json();

      if (!response.ok) {
        setApiError(data.error);
        return;
      }

      tokenSetup(data.token, true);

      setEmail("");
      setPassword("");

      setSuccessMessage("Login successful.");
      navigate("/todos");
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
            Welcome Back
          </h1>

          <p className="text-sm text-text-secondary">
            Sign in to continue managing your tasks.
          </p>
        </div>

        {/* Login Form */}

        <form onSubmit={loginUser} className="space-y-5">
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
              autoComplete="current-password"
              placeholder="Enter your password"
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
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Signup Navigation */}

        <p className="mt-6 text-center text-sm text-text-secondary">
          Don't have an account?{" "}
          <Link
            to="/auth/signup"
            className="font-semibold text-primary hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

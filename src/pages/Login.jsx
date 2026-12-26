import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, TextInput, Button, Banner } from "@astryxdesign/core";
import API_URL from "../config/api";

function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [banner, setBanner] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setBanner(null);

    const errors = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Enter a valid email address";
    }
    if (!pass) {
      errors.pass = "Password is required";
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: email.trim(), pass }),
      });

      const data = await res.json();

      if (!res.ok) {
        setBanner({
          status: "error",
          title: "Unable to sign in",
          description: data.message || "Invalid credentials. Please try again.",
        });
        return;
      }

      switch (data.role) {
        case "admin":
          navigate("/adminDashboard");
          break;
        case "retailer":
          navigate("/retailerDashboard");
          break;
        default:
          navigate("/home");
      }
    } catch (err) {
      console.error(err);
      setBanner({
        status: "error",
        title: "Server error",
        description: "Unable to connect to the server. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen d-flex align-items-center justify-content-center py-5 px-3"
      style={{
        background:
          "linear-gradient(135deg, #f8fafc 0%, #ede9fe 55%, #f1f5f9 100%)",
      }}
    >
      <div style={{ width: "100%", maxWidth: 440 }}>
        <div className="text-center mb-4">
          <button
            type="button"
            className="btn border-0 p-2 rounded-3 mb-2"
            style={{ background: "linear-gradient(135deg, #4c1d95, #6d28d9)" }}
            onClick={() => navigate("/")}
            aria-label="NearMART Home"
          >
            <img src="/nearmart_logo.png" alt="NearMART" style={{ height: 34 }} />
          </button>
          <h1 className="h3 fw-bold text-dark mb-1">Welcome back</h1>
          <p className="text-secondary small mb-0">
            Sign in to continue shopping or manage your dashboard
          </p>
        </div>

        <Card elevation="low" padding={6}>
          <form onSubmit={handleLogin} noValidate>
            <div className="d-flex flex-column gap-3">
              {banner && (
                <Banner
                  status={banner.status}
                  title={banner.title}
                  description={banner.description}
                  isDismissable
                  onDismiss={() => setBanner(null)}
                />
              )}

              <TextInput
                type="email"
                label="Email Address"
                placeholder="you@example.com"
                value={email}
                onChange={(val) => {
                  setEmail(val);
                  if (fieldErrors.email) {
                    setFieldErrors((p) => ({ ...p, email: undefined }));
                  }
                }}
                isRequired
                isDisabled={isLoading}
                autoComplete="email"
                width="100%"
                status={
                  fieldErrors.email
                    ? { type: "error", message: fieldErrors.email }
                    : undefined
                }
              />

              <TextInput
                type="password"
                label="Password"
                placeholder="Enter your password"
                value={pass}
                onChange={(val) => {
                  setPass(val);
                  if (fieldErrors.pass) {
                    setFieldErrors((p) => ({ ...p, pass: undefined }));
                  }
                }}
                isRequired
                isDisabled={isLoading}
                autoComplete="current-password"
                width="100%"
                status={
                  fieldErrors.pass
                    ? { type: "error", message: fieldErrors.pass }
                    : undefined
                }
              />

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  label={isLoading ? "Signing in…" : "Sign In"}
                  isLoading={isLoading}
                  width="100%"
                />
              </div>

              <div className="text-center small text-secondary pt-2">
                Not registered yet?{" "}
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  label="Create account"
                  onClick={() => navigate("/signup")}
                />
              </div>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default Login;

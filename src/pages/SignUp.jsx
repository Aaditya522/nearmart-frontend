import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, TextInput, Selector, FileInput, Button, Banner } from "@astryxdesign/core";
import API_URL from "../config/api";

const ROLE_OPTIONS = [
  { value: "user", label: "Customer", description: "Browse local stores and place orders" },
  { value: "retailer", label: "Retailer", description: "List products and manage your shop" },
];

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    name: "",
    pass: "",
    role: "user",
    address: "",
    city: "",
    pincode: "",
    phone: "",
    shopName: "",
    productType: "",
    shopImage: null,
    serviceablePincodesRaw: "",
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [banner, setBanner] = useState(null); // { status: 'error' | 'success', title, description? }
  const [isLoading, setIsLoading] = useState(false);

  const updateField = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validate = () => {
    const errors = {};
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Enter a valid email address";
    }
    if (!formData.name.trim()) errors.name = "Full name is required";
    if (!formData.pass || formData.pass.length < 4) {
      errors.pass = "Password must be at least 4 characters";
    }
    if (!formData.phone.trim()) errors.phone = "Phone number is required";
    if (!formData.address.trim()) errors.address = "Street address is required";
    if (!formData.city.trim()) errors.city = "City is required";
    if (!formData.pincode.trim()) errors.pincode = "Pincode is required";

    if (formData.role === "retailer") {
      if (!formData.shopName.trim()) errors.shopName = "Shop name is required";
      if (!formData.productType.trim()) errors.productType = "Product category is required";
      if (!formData.shopImage) errors.shopImage = "Please upload a shop image";

      const pins = [
        ...new Set(
          formData.serviceablePincodesRaw
            .split(",")
            .map((p) => p.trim())
            .filter((p) => p && p !== formData.pincode.trim())
        ),
      ];
      if (pins.length < 2 || pins.length > 6) {
        errors.serviceablePincodesRaw =
          "Enter 2 to 6 unique pincodes excluding your shop pincode";
      }
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBanner(null);

    if (!validate()) {
      setBanner({
        status: "error",
        title: "Please fix the highlighted fields before continuing.",
      });
      return;
    }

    const pins = [
      ...new Set(
        formData.serviceablePincodesRaw
          .split(",")
          .map((p) => p.trim())
          .filter((p) => p && p !== formData.pincode.trim())
      ),
    ];

    const form = new FormData();
    form.append("email", formData.email.trim());
    form.append("name", formData.name.trim());
    form.append("pass", formData.pass);
    form.append("role", formData.role);
    form.append("phone", formData.phone.trim());
    form.append("address", formData.address.trim());
    form.append("city", formData.city.trim());
    form.append("pincode", formData.pincode.trim());

    if (formData.role === "retailer") {
      form.append("shopName", formData.shopName.trim());
      form.append("productType", formData.productType.trim());
      form.append("serviceablePincodes", JSON.stringify(pins));
      if (formData.shopImage) {
        form.append("shopImage", formData.shopImage);
      }
    }

    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/signup`, {
        method: "POST",
        credentials: "include",
        body: form,
      });

      const text = await res.text();
      if (!res.ok) {
        setBanner({
          status: "error",
          title: "Signup failed",
          description: text || "Unable to create your account. Please try again.",
        });
        return;
      }

      if (formData.role === "user") {
        setBanner({
          status: "success",
          title: "Account created successfully",
          description: "Redirecting you to sign in…",
        });
        setTimeout(() => navigate("/login"), 900);
      } else {
        setBanner({
          status: "success",
          title: "Retailer request submitted",
          description: "Your store is awaiting admin approval before you can sign in.",
        });
      }
    } catch (err) {
      console.error(err);
      setBanner({
        status: "error",
        title: "Network error",
        description: "Could not reach the server. Please check your connection and try again.",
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
      <div style={{ width: "100%", maxWidth: 640 }}>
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
          <h1 className="h3 fw-bold text-dark mb-1">Create your NearMART account</h1>
          <p className="text-secondary small mb-0">
            Built with Meta Astryx · Shop locally or register your neighborhood store
          </p>
        </div>

        <Card elevation="low" padding={6}>
          <form onSubmit={handleSubmit} noValidate>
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

              <Selector
                label="Account Role"
                options={ROLE_OPTIONS}
                value={formData.role}
                onChange={(val) => updateField("role", val || "user")}
                isDisabled={isLoading}
                width="100%"
              />

              <div className="row g-3">
                <div className="col-md-6">
                  <TextInput
                    label="Full Name"
                    placeholder="e.g., Aaditya Bansal"
                    value={formData.name}
                    onChange={(val) => updateField("name", val)}
                    isRequired
                    isDisabled={isLoading}
                    width="100%"
                    status={
                      fieldErrors.name
                        ? { type: "error", message: fieldErrors.name }
                        : undefined
                    }
                  />
                </div>

                <div className="col-md-6">
                  <TextInput
                    type="email"
                    label="Email Address"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(val) => updateField("email", val)}
                    isRequired
                    isDisabled={isLoading}
                    width="100%"
                    autoComplete="email"
                    status={
                      fieldErrors.email
                        ? { type: "error", message: fieldErrors.email }
                        : undefined
                    }
                  />
                </div>

                <div className="col-md-6">
                  <TextInput
                    type="password"
                    label="Password"
                    placeholder="At least 4 characters"
                    value={formData.pass}
                    onChange={(val) => updateField("pass", val)}
                    isRequired
                    isDisabled={isLoading}
                    width="100%"
                    autoComplete="new-password"
                    status={
                      fieldErrors.pass
                        ? { type: "error", message: fieldErrors.pass }
                        : undefined
                    }
                  />
                </div>

                <div className="col-md-6">
                  <TextInput
                    type="tel"
                    label="Phone Number"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={(val) => updateField("phone", val)}
                    isRequired
                    isDisabled={isLoading}
                    width="100%"
                    status={
                      fieldErrors.phone
                        ? { type: "error", message: fieldErrors.phone }
                        : undefined
                    }
                  />
                </div>

                <div className="col-12">
                  <TextInput
                    label="Street Address"
                    placeholder="House / Shop no., sector, landmark"
                    value={formData.address}
                    onChange={(val) => updateField("address", val)}
                    isRequired
                    isDisabled={isLoading}
                    width="100%"
                    status={
                      fieldErrors.address
                        ? { type: "error", message: fieldErrors.address }
                        : undefined
                    }
                  />
                </div>

                <div className="col-md-6">
                  <TextInput
                    label="City"
                    placeholder="e.g., Chandigarh"
                    value={formData.city}
                    onChange={(val) => updateField("city", val)}
                    isRequired
                    isDisabled={isLoading}
                    width="100%"
                    status={
                      fieldErrors.city
                        ? { type: "error", message: fieldErrors.city }
                        : undefined
                    }
                  />
                </div>

                <div className="col-md-6">
                  <TextInput
                    label="Pincode"
                    placeholder="e.g., 160036"
                    value={formData.pincode}
                    onChange={(val) => updateField("pincode", val)}
                    isRequired
                    isDisabled={isLoading}
                    width="100%"
                    inputMode="numeric"
                    status={
                      fieldErrors.pincode
                        ? { type: "error", message: fieldErrors.pincode }
                        : undefined
                    }
                  />
                </div>
              </div>

              {formData.role === "retailer" && (
                <div className="border-top pt-3 mt-1 d-flex flex-column gap-3">
                  <div className="small fw-bold text-uppercase text-secondary">
                    Retailer Store Details
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <TextInput
                        label="Shop Name"
                        placeholder="e.g., Fresh Basket Mart"
                        value={formData.shopName}
                        onChange={(val) => updateField("shopName", val)}
                        isRequired
                        isDisabled={isLoading}
                        width="100%"
                        status={
                          fieldErrors.shopName
                            ? { type: "error", message: fieldErrors.shopName }
                            : undefined
                        }
                      />
                    </div>

                    <div className="col-md-6">
                      <TextInput
                        label="Products Category"
                        placeholder="e.g., Groceries, Dairy"
                        value={formData.productType}
                        onChange={(val) => updateField("productType", val)}
                        isRequired
                        isDisabled={isLoading}
                        width="100%"
                        status={
                          fieldErrors.productType
                            ? { type: "error", message: fieldErrors.productType }
                            : undefined
                        }
                      />
                    </div>
                  </div>

                  <TextInput
                    label="Serviceable Pincodes"
                    description="Enter 2–6 comma-separated pincodes excluding your shop pincode"
                    placeholder="160036, 160047, 160059"
                    value={formData.serviceablePincodesRaw}
                    onChange={(val) => updateField("serviceablePincodesRaw", val)}
                    isRequired
                    isDisabled={isLoading}
                    width="100%"
                    status={
                      fieldErrors.serviceablePincodesRaw
                        ? {
                            type: "error",
                            message: fieldErrors.serviceablePincodesRaw,
                          }
                        : undefined
                    }
                  />

                  <FileInput
                    label="Shop Image"
                    description="PNG or JPG up to 2 MB"
                    accept="image/*"
                    mode="dropzone"
                    maxSize={2 * 1024 * 1024}
                    value={formData.shopImage}
                    onChange={(file) =>
                      updateField("shopImage", Array.isArray(file) ? file[0] : file)
                    }
                    isRequired
                    isDisabled={isLoading}
                    width="100%"
                    status={
                      fieldErrors.shopImage
                        ? { type: "error", message: fieldErrors.shopImage }
                        : undefined
                    }
                  />
                </div>
              )}

              <div className="pt-2 d-flex flex-column gap-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  label={isLoading ? "Creating account…" : "Sign Up"}
                  isLoading={isLoading}
                  width="100%"
                />

                <div className="text-center small text-secondary pt-2">
                  Already registered?{" "}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    label="Sign In"
                    onClick={() => navigate("/login")}
                  />
                </div>
              </div>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Signup;

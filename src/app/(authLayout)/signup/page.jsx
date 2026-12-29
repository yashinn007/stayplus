"use client";

import { uploadImage } from "@/components/utils/UploadImage";
import { authClient } from "@/lib/auth-client";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  ListBox,
  TextField,
  Select,
  Spinner,
} from "@heroui/react";
import Link from "next/link";
import { redirect, useSearchParams } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  // callbackUrl
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      setLoading(true);

      const uploadedUrl = await uploadImage(file);

      setImageUrl(uploadedUrl);

      //console.log("Uploaded Image URL:", uploadedUrl);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handelSignupForm = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const userData = Object.fromEntries(formData.entries());

    const { data, error } = await authClient.signUp.email({
      name: userData.name,
      email: userData.email,
      password: userData.password,
      image: imageUrl,
      role: userData.role,
    });

    if (data) {
      toast.success(" Signup Successfull");

      const targetUrl = new URL(callbackUrl, window.location.origin);

      const safeCallbackUrl =
        targetUrl.origin === window.location.origin
          ? targetUrl.pathname + targetUrl.search + targetUrl.hash
          : "/";

      window.location.replace(safeCallbackUrl);
    }
    if (error) {
      if (
        error.message === "User already exists. Use another email." ||
        error.code === "USER_ALREADY_EXISTS"
      ) {
        toast.error("This email is already registered. Please login!");
      } else {
        toast.error("Something went wrong!");
      }
    }
  };

  const handelGoogleSignIn = async () => {
    const data = await authClient.signIn.social({
      provider: "google",
    });
  };

  return (
    <div className="flex justify-start flex-col items-center py-10 lg:py-16">
      <h2 className="text-3xl font-bold mb-7">Sign up</h2>
      <div className=" bg-[#FFD33E] py-5 px-4 rounded-xl">
        {/* form */}
        <Form
          onSubmit={handelSignupForm}
          className="flex w-[80vw] md:w-96 flex-col gap-4 "
          render={(props) => <form {...props} data-custom="foo" />}
        >
          {/* name */}
          <TextField isRequired name="name" type="text">
            <Label>Name</Label>
            <Input placeholder="Enter your name" />
            <FieldError />
          </TextField>
          {/* email */}
          <TextField
            isRequired
            name="email"
            type="email"
            validate={(value) => {
              if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                return "Please enter a valid email address";
              }
              return null;
            }}
          >
            <Label>Email</Label>
            <Input placeholder="john@example.com" />
            <FieldError />
          </TextField>
          {/* photo */}
          <div className="flex flex-col gap-1">
            <Label>Image</Label>
            <div className="relative">
              <Input
                className="w-full"
                id="image"
                name="image"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
              />
              {loading && (
                <Spinner
                  size="sm"
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                />
              )}
            </div>
            <FieldError />
          </div>

          <Select
            name="role"
            className="w-full"
            placeholder="Select one "
            defaultValue="tenant"
          >
            <Label>Role</Label>
            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                <ListBox.Item id="tenant" textValue="tenant">
                  Tenant
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item id="owner" textValue="owner">
                  Property Owner
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              </ListBox>
            </Select.Popover>
            <Description>Select your Role (Requred)</Description>
          </Select>

          <TextField
            isRequired
            minLength={6}
            name="password"
            type="password"
            validate={(value) => {
              if (value.length < 6) {
                return "Password must be at least 6 characters";
              }
              if (!/[A-Z]/.test(value)) {
                return "Password must contain at least one uppercase letter";
              }
              if (!/[0-9]/.test(value)) {
                return "Password must contain at least one number";
              }
              return null;
            }}
          >
            <Label>Password</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="pr-10 w-full"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </button>
            </div>
            <Description>
              Must be at least 6 characters with 1 uppercase and 1 number
            </Description>
            <FieldError />
          </TextField>
          <div>
            <Button type="submit" className="bg-[#1B9BFB] w-full">
              Sign up
            </Button>
          </div>
        </Form>
        <p className="text-center text-gray-500 my-4">or</p>
        <Button
          onClick={handelGoogleSignIn}
          className="w-full border border-[#1B9BFB] bg-white text-black"
        >
          <FcGoogle /> Continue with Google
        </Button>
        <p className="text-gray-500 text-xs text-center mt-3">
          Already have an account?{" "}
          <Link href={`/login?callbackUrl=${callbackUrl}`}>
            <span className="text-blue-500 font-bold ">Login</span>
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;

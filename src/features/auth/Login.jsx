import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import { login } from "./authSlice";
import toast from "react-hot-toast";
import SpinnerMini from "../../ui/SpinnerMini";
import { useNavigate } from "react-router";
export default function Login() {

  const navigate = useNavigate();
  const loginSchema = z.object({
    email: z
      .email({ message: "Enter valid Email" })
      .nonempty({ message: "This field is required" }),

    password: z
      .string()
      .nonempty({ message: "This field is required" })
      .regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/gm, {
        message:
          "Password must be at least 8 characters long and include upper and lowercase letters and a number",
      })
      .min(6, { message: "Password must be at least 6 characters" })
      .max(50, { message: "Password must be at most 50 characters" }),
  });
  const dispatch = useDispatch();
  const { status, error, message } = useSelector((state) => state.auth);

  
  const isLogin = status === "loading";
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
    reValidateMode: "onChange",
    resolver: zodResolver(loginSchema),
  });
  function onSubmit(data) {
    dispatch(login(data));
  }
  useEffect(
    function () {
      if (status === "succeeded") {
        toast.success(message || "login succeeded");
        navigate("/products");
        reset();
      } else if (status === "failed") {
        toast.error(error || "login failed");
      }
    },
    [status, error, message, reset, navigate]
  );
  return (
    <form
      className="flex flex-col bg-white px-[40px] py-[20px]"
      onSubmit={handleSubmit(onSubmit)}
    >
      {/* email */}
      <div className="mb-1 flex flex-col gap-2 py-[5px]">
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Your email
        </label>
        <input
          type="email"
          id="email"
          disabled={isLogin}
          className="dark:shadow-xs-light block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 shadow-xs focus:border-blue-500 focus:ring-blue-500 disabled:cursor-not-allowed"
          {...register("email")}
        />
        {errors.email && (
          <div
            className="mb-4 rounded-lg bg-red-50 p-4 text-sm text-red-800"
            role="alert"
          >
            <span className="font-medium">Error! </span>
            {errors.email.message}
          </div>
        )}
      </div>
      <div className="mb-1 flex flex-col gap-2 py-[5px]">
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Your password
        </label>
        <input
          type="password"
          id="password"
          disabled={isLogin}
          className="dark:shadow-xs-light block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 shadow-xs focus:border-blue-500 focus:ring-blue-500 disabled:cursor-not-allowed"
          {...register("password")}
        />
        {errors.password && (
          <div
            className="mb-4 rounded-lg bg-red-50 p-4 text-sm text-red-800"
            role="alert"
          >
            <span className="font-medium">Error! </span>
            {errors.password.message}
          </div>
        )}
      </div>
      <div className="mb-1 flex flex-col gap-2 py-[5px]">
        <button
          type="submit"
          disabled={isLogin}
          className="cursor-pointer rounded-lg bg-[var(--main-color)] px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-green-800 focus:ring-green-300 focus:outline-none disabled:cursor-not-allowed"
        >
          {!isLogin ? "Login" : <SpinnerMini />}
        </button>
      </div>
    </form>
  );
}

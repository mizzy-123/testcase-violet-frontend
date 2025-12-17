"use client";

import { useRouter } from "next/navigation";
import { loginSchema, LoginSchema } from "./schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useMutation } from "@tanstack/react-query";

const useLogin = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const loginService = async (payload: LoginSchema) => {
    const res = await signIn("credentials", {
      redirect: false,
      email: payload.email,
      password: payload.password,
    });

    if (res?.error) {
      throw new Error("Email atau password salah");
    }

    return res;
  };

  const { mutate: mutateLogin, isPending: isPendingLogin } = useMutation({
    mutationFn: loginService,
    onError: (e: Error) => {
      alert(e.message);
    },
    onSuccess: () => {
      reset();
      router.push("/");
    },
  });

  const handleLogin = (data: LoginSchema) => mutateLogin(data);

  return {
    register,
    handleSubmit,
    errors,
    reset,
    handleLogin,
    isPendingLogin,
  };
};

export default useLogin;

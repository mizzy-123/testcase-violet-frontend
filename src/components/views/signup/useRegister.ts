"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterSchema, registerSchema } from "./schema";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

const useRegister = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const registerService = async (payload: RegisterSchema) => {
    const res = await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/register`,
      payload
    );

    return res;
  };

  const { mutate: mutateRegister, isPending: isPendingRegister } = useMutation({
    mutationFn: registerService,
    onError: (e: Error) => {
      alert(e.message);
    },
    onSuccess: () => {
      reset();
      router.push("/login");
    },
  });

  const handleRegister = (data: RegisterSchema) => mutateRegister(data);

  return {
    register,
    handleRegister,
    handleSubmit,
    errors,
    reset,
    isPendingRegister,
    control,
  };
};

export default useRegister;

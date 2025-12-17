import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

const useHome = () => {
  const router = useRouter();

  const logoutService = async () => {
    const res = await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/logout`
    );
    await signOut();
    return res;
  };

  const { mutate: mutateLogout, isPending: isPendingLogout } = useMutation({
    mutationFn: logoutService,
    onError: (e: Error) => {
      alert(e.message);
    },
    onSuccess: () => {
      router.refresh();
    },
  });

  const handleLogout = () => mutateLogout();

  return {
    handleLogout,
    isPendingLogout,
  };
};

export default useHome;

"use client";

import { Button } from "@/components/ui/button";
import useHome from "./useHome";
import { useSession } from "next-auth/react";

export default function HomeView() {
  const { handleLogout } = useHome();

  const session = useSession();
  return (
    <>
      <p>{session.data?.name}</p>
      <Button variant="default" onClick={() => handleLogout()}>
        Logout
      </Button>
    </>
  );
}

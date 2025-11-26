"use client";

import { authClient } from "@/lib/auth-client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/stores/user.store";

const AuthDetector: React.FC = () => {
  const router = useRouter();
  const { setUser } = useUserStore();
  const handleGetSession = React.useCallback(async () => {
    const session = await authClient.getSession();

    if (!session) {
      router.push("/login");
      return;
    }

    setUser(session.data?.user || null);
  }, [router, setUser]);

  React.useEffect(() => {
    handleGetSession();
  }, [handleGetSession]);

  return null;
};

export default AuthDetector;

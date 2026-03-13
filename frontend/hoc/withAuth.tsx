"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthState } from "@/providers/auth-provider";
import { getAuthToken } from "@/utils/axiosInstance";
import { Spin } from "antd";
import { useStyles } from "./styles";

export function withAuth<T extends object>(
  WrappedComponent: React.ComponentType<T>
) {
  return function AuthenticatedComponent(props: T) {
    const router = useRouter();
    const { isAuthenticated, isPending } = useAuthState();
    const token = getAuthToken();
    const { styles } = useStyles();

    useEffect(() => {
      if (!isPending && !isAuthenticated && !token) {
        router.replace("/login");
      }
    }, [isAuthenticated, isPending, token, router]);

    if (isPending) {
      return (
        <div className={styles.loading}>
          <Spin className={styles.spinner} size="large" />
        </div>
      );
    }

    if (!isAuthenticated && !token) return null;

    return <WrappedComponent {...props} />;
  };
}

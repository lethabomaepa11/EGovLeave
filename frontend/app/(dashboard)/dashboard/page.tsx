"use client";
import { useRouter } from "next/navigation";
import { withAuth } from "@/hoc/withAuth";
import { useStyles } from "./styles/style";
import { useAuthAction, useAuthState } from "@/providers/auth-provider";

function DashboardPage() {
  const router = useRouter();
  const { logout } = useAuthAction();
  const { user } = useAuthState();
  const { styles } = useStyles();

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>GovLeave Dashboard</h1>
          <p className={styles.subtitle}>
            Welcome back{user ? `, user #${user.userId}` : ""}.
          </p>
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.actionButton}
            onClick={() => router.push("/employees")}
          >
            Employees
          </button>
          <button
            type="button"
            className={styles.actionButton}
            onClick={() => router.push("/departments")}
          >
            Departments
          </button>
          <button
            type="button"
            className={styles.actionButton}
            onClick={() => router.push("/leaves")}
          >
            Leave Requests
          </button>
          <button type="button" className={styles.actionButton} onClick={logout}>
            Sign out
          </button>
        </div>
      </div>
      <div className={styles.cards}>
        <div className={styles.card}>
          <p className={styles.cardLabel}>Total employees</p>
          <p className={styles.cardValue}>—</p>
        </div>
        <div className={styles.card}>
          <p className={styles.cardLabel}>Open leave requests</p>
          <p className={styles.cardValue}>—</p>
        </div>
        <div className={styles.card}>
          <p className={styles.cardLabel}>Departments</p>
          <p className={styles.cardValue}>—</p>
        </div>
      </div>
    </div>
  );
}

export default withAuth(DashboardPage);

import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import { Modal } from "../Modal/Modal";
import { LoginForm } from "../AuthModals/LoginForm";
import { RegisterForm } from "../AuthModals/RegisterForm";
import styles from "./SharedLayout.module.css";

export default function SharedLayout() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const [authModal, setAuthModal] = useState<"login" | "register" | null>(null);

  const closeModal = () => setAuthModal(null);

  const handleLogout = () => {
    void logout();
  };

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.headerContainer}`}>
          <Link to="/" className={styles.logo}>
            LearnLingo
          </Link>

          <nav className={styles.nav}>
            <Link to="/" className={styles.navLink}>
              Home
            </Link>
            <Link to="/teachers" className={styles.navLink}>
              Teachers
            </Link>
            {isAuthenticated && (
              <Link to="/favorites" className={styles.navLink}>
                Favorites
              </Link>
            )}
          </nav>

          {!loading && (
            <div className={styles.authBox}>
              {isAuthenticated ? (
                <>
                  <span>{user?.displayName || user?.email}</span>
                  <button
                    className={styles.loginBtn}
                    type="button"
                    onClick={handleLogout}
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <button
                    className={styles.loginBtn}
                    type="button"
                    onClick={() => setAuthModal("login")}
                  >
                    Log in
                  </button>
                  <button
                    className={styles.registerBtn}
                    type="button"
                    onClick={() => setAuthModal("register")}
                  >
                    Registration
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <Modal
        isOpen={authModal === "login"}
        onClose={closeModal}
        title="Log In"
        subtitle="Welcome back! Please enter your credentials to access your account and continue your search for an teacher."
      >
        <LoginForm onSuccess={closeModal} />
      </Modal>

      <Modal
        isOpen={authModal === "register"}
        onClose={closeModal}
        title="Registration"
        subtitle="Thank you for your interest in our platform! In order to register, we need some information. Please provide us with the following information"
      >
        <RegisterForm onSuccess={closeModal} />
      </Modal>
    </>
  );
}

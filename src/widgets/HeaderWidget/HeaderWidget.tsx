'use client';

import { useSelector, useDispatch } from 'react-redux';
import { logout } from '@/entities/user/model/authSlice';
import { Button } from '@/shared/ui/Button/Button';
import { Modal } from '@/shared/ui/Modal/Modal';
import { useState } from 'react';
import { LoginForm } from '@/features/auth/ui/LoginForm/LoginForm'; 
import { RootState, AppDispatch } from '@/store'; 
import styles from './HeaderWidget.module.scss';

export const HeaderWidget = () => {
  const { isLoggedIn, userName } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.logo__uber}>UBER</span>
          <span className={styles.logo__eats}>EATS</span>
        </div>

        <div className={styles.userNav}>
          {isLoggedIn ? (
            <>
              <div className={styles.avatar}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <span className={styles.userName}>{userName}</span>
              <button className={styles.iconButton} onClick={handleLogout}>
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                </svg>
              </button>
            </>
          ) : (
            <Button variant="secondary" size="medium" onClick={() => setIsLoginModalOpen(true)}>
              Войти
            </Button>
          )}

          {/* <button className={styles.iconButton} aria-label="Корзина">
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10v8a2 2 0 002 2H5a2 2 0 002-2v-8zm5-1a2 2 0 110-4 2 2 0 010 4z"
              />
            </svg>
          </button> */}
        </div>
      </div>

      <Modal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} title="Вход">
        <LoginForm onClose={() => setIsLoginModalOpen(false)} />
      </Modal>
    </header>
  );
};
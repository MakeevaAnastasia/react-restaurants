'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '@/entities/user/model/authSlice';
import { Button } from '@/shared/ui/Button/Button';
import styles from './LoginForm.module.scss';

interface LoginFormProps {
  onClose: () => void;
}

export const LoginForm = ({ onClose }: LoginFormProps) => {
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!name.trim()) {
      setError('Пожалуйста, введите ваше имя');
      return;
    }
    dispatch(login({ name, email }));
    onClose();
  };

  return (
    <div>
      {error && <div className={styles.error}>{error}</div>}
      <div className={styles.formGroup}>
        <label className={styles.label}>Имя</label>
        <input
          type="text"
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className={styles.formGroup}>
        <label className={styles.label}>Email (admin@example.com → админ)</label>
        <input
          type="email"
          className={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className={styles.formGroup}>
        <label className={styles.label}>Пароль</label>
        <input
          type="password"
          className={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <Button onClick={handleSubmit} className="w-full">
        Войти
      </Button>
    </div>
  );
};
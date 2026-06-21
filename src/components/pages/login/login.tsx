import React from 'react';
import styles from './Login.module.scss';

const Login: React.FC = () => {
  return (
    <div className={styles.container}>
      <div className={styles.form}>
        {/* Логотип */}
        <div className={styles.logo}>
          <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
            <rect width="50" height="50" rx="12" fill="#FF8838" />
            <path d="M25 15 L35 35 L30 35 L25 25 L20 35 L15 35 L25 15Z" fill="white" />
          </svg>
        </div>

        {/* Заголовки */}
        <div className={styles.header}>
          <h1 className={styles.title}>Контроль посещаемости</h1>
          <p className={styles.subtitle}>Войдите в систему</p>
        </div>

        {/* Поле ввода логина */}
        <div className={styles.field}>
          <label className={styles.label}>Логин</label>
          <input
            type="text"
            className={styles.input}
            placeholder="Логин"
          />
        </div>

        {/* Поле ввода пароля */}
        <div className={styles.field}>
          <label className={styles.label}>Пароль</label>
          <input
            type="password"
            className={styles.input}
            placeholder="Пароль"
          />
        </div>

        {/* Кнопка входа */}
        <button className={styles.button}>Войти</button>
      </div>
    </div>
  );
};

export default Login;
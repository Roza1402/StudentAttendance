import { type InputHTMLAttributes } from 'react';
import styles from './Input.module.scss';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;              // текст над полем (например, "Логин")
  placeholder?: string;       // текст внутри поля (например, "Логин")
  type?: string;              // тип: text, password, email и т.д.
  value?: string;             // значение
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;             // сообщение об ошибке (опционально)
}

export const Input = ({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  error,
  ...props
}: InputProps) => {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <input
        type={type}
        className={`${styles.input} ${error ? styles.error : ''}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        {...props}
      />
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
};
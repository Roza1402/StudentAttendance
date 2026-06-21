import { type ButtonHTMLAttributes } from 'react';
import styles from './Button.module.scss';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;               // текст на кнопке
  variant?: 'primary' | 'secondary' | 'danger'; // вариант (опционально)
  fullWidth?: boolean;        // ширина 100% или фиксированная (опционально)
  onClick?: () => void;       // обработчик клика
  disabled?: boolean;         // неактивное состояние
  type?: 'button' | 'submit' | 'reset';
}

export const Button = ({
  text,
  variant = 'primary',
  fullWidth = true,
  onClick,
  disabled = false,
  type = 'button',
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={`${styles.button} ${styles[variant]} ${fullWidth ? styles.fullWidth : ''}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {text}
    </button>
  );
};
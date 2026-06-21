import styles from './control.text.module.scss';

interface ControlTextProps {
  title: string;       // главный заголовок (например, "Контроль посещаемости")
  subtitle: string;    // подзаголовок (например, "Войдите в систему")
  align?: 'left' | 'center' | 'right'; // выравнивание (по умолчанию center)
}

export const ControlText = ({ 
  title, 
  subtitle, 
  align = 'center' 
}: ControlTextProps) => {
  return (
    <div className={`${styles.container} ${styles[align]}`}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.subtitle}>{subtitle}</p>
    </div>
  );
};
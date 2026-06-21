import styles from './logo.module.scss';

interface LogoProps {
  size?: number; // размер логотипа (по умолчанию 50)
}

export const Logo = ({ size = 50 }: LogoProps) => {
  return (
    <div 
      className={styles.logo} 
      style={{ width: size, height: size }}
    >
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 50 50" 
        fill="none"
      >
        <rect 
          x="0" 
          y="0" 
          width="50" 
          height="50" 
          rx="12" 
          fill="#FF8838"
        />
        <path 
          d="M25 15 L35 35 L30 35 L25 25 L20 35 L15 35 L25 15Z" 
          fill="white" 
        />
      </svg>
    </div>
  );
};
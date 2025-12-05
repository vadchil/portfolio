import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

/**
 * Button Component
 * Reusable button dengan animasi dan variant
 */
const Button = ({ 
  children, 
  variant = "primary", 
  href, 
  onClick, 
  icon: Icon,
  className = "",
  ...props 
}) => {
  const baseStyles = "inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-accent text-white hover:bg-accent-dark focus:ring-accent shadow-lg hover:shadow-xl",
    secondary: "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600",
    outline: "border-2 border-accent text-accent hover:bg-accent hover:text-white",
    ghost: "text-accent hover:bg-accent/10",
  };

  const buttonContent = (
    <>
      {children}
      {href && <ExternalLink size={16} />}
      {Icon && <Icon size={16} />}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        {...props}
      >
        {buttonContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {buttonContent}
    </motion.button>
  );
};

export default Button;


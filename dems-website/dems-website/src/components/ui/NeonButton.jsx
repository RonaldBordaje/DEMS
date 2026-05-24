export function NeonButton({ children, onClick, variant = 'outline', size = 'md', disabled = false, className = '', type = 'button', 'aria-label': ariaLabel }) {
  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  if (variant === 'solid') {
    return (
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        className={`btn-neon-solid rounded-sm font-display tracking-widest uppercase transition-all ${sizes[size]} ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`btn-neon rounded-sm font-display tracking-widest ${sizes[size]} ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
    >
      <span>{children}</span>
    </button>
  );
}

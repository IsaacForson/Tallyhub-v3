// TallyHub v3.0 - Input Component
// Form input with DaisyUI styling

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  variant?: 'bordered' | 'ghost' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';
  inputSize?: 'xs' | 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = 'text',
      label,
      error,
      hint,
      variant = 'bordered',
      inputSize = 'md',
      icon,
      iconPosition = 'left',
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    const variantClasses = {
      bordered: 'input-bordered',
      ghost: 'input-ghost',
      primary: 'input-primary',
      secondary: 'input-secondary',
      accent: 'input-accent',
      info: 'input-info',
      success: 'input-success',
      warning: 'input-warning',
      error: 'input-error',
    };

    const sizeClasses = {
      xs: 'input-xs',
      sm: 'input-sm',
      md: '',
      lg: 'input-lg',
    };

    const inputElement = (
      <input
        ref={ref}
        id={inputId}
        type={type}
        className={cn(
          'input w-full',
          variantClasses[variant],
          sizeClasses[inputSize],
          error && 'input-error',
          icon && iconPosition === 'left' && 'pl-10',
          icon && iconPosition === 'right' && 'pr-10',
          className
        )}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        {...props}
      />
    );

    return (
      <div className="form-control w-full">
        {label && (
          <label htmlFor={inputId} className="label">
            <span className="label-text font-medium">{label}</span>
          </label>
        )}
        
        {icon ? (
          <div className="relative">
            {iconPosition === 'left' && (
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-base-content/50">
                {icon}
              </div>
            )}
            {inputElement}
            {iconPosition === 'right' && (
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-base-content/50">
                {icon}
              </div>
            )}
          </div>
        ) : (
          inputElement
        )}

        {error && (
          <label className="label" id={`${inputId}-error`}>
            <span className="label-text-alt text-error">{error}</span>
          </label>
        )}
        
        {!error && hint && (
          <label className="label" id={`${inputId}-hint`}>
            <span className="label-text-alt text-base-content/60">{hint}</span>
          </label>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };

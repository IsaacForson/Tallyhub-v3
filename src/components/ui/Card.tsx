// TallyHub v3.0 - Card Component
// Flexible card component with DaisyUI styling

import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'bordered' | 'compact' | 'side';
  hoverable?: boolean;
  imageFull?: boolean;
}

function Card({
  className,
  variant = 'default',
  hoverable = false,
  imageFull = false,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'card bg-base-100',
        variant === 'bordered' && 'card-bordered',
        variant === 'compact' && 'card-compact',
        variant === 'side' && 'card-side',
        hoverable && 'hover:shadow-lg transition-shadow cursor-pointer',
        imageFull && 'image-full',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {}

function CardBody({ className, children, ...props }: CardBodyProps) {
  return (
    <div className={cn('card-body', className)} {...props}>
      {children}
    </div>
  );
}

interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

function CardTitle({ className, as: Comp = 'h2', children, ...props }: CardTitleProps) {
  return (
    <Comp className={cn('card-title', className)} {...props}>
      {children}
    </Comp>
  );
}

interface CardActionsProps extends React.HTMLAttributes<HTMLDivElement> {
  justify?: 'start' | 'center' | 'end';
}

function CardActions({ className, justify = 'end', children, ...props }: CardActionsProps) {
  return (
    <div
      className={cn(
        'card-actions',
        justify === 'start' && 'justify-start',
        justify === 'center' && 'justify-center',
        justify === 'end' && 'justify-end',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface CardFigureProps extends React.HTMLAttributes<HTMLElement> {}

function CardFigure({ className, children, ...props }: CardFigureProps) {
  return (
    <figure className={cn(className)} {...props}>
      {children}
    </figure>
  );
}

export { Card, CardBody, CardTitle, CardActions, CardFigure };

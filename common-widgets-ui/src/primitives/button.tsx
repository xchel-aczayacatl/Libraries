import React from "react"

export type ButtonVariant = "solid" | "outline" | "ghost" | "subtle" | "switch"
export type ButtonSize = "sm" | "md" | "lg"

export type ButtonProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  fullWidth?: boolean
  disabled?: boolean
  as?: "button" | "a"
  href?: string
  active?: boolean
} & React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement>

export function Button({
  variant = "solid",
  size = "md",
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled = false,
  as = "button",
  href,
  active = false,
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const Component = as
  const isIconOnly = !children

  const classes = [
    "hui-button",
    `hui-button--${variant}`,
    `hui-button--${size}`,
    active && "hui-button--active",
    fullWidth && "hui-button--full",
    isIconOnly && "hui-button--icon-only",
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <Component
      className={classes}
      disabled={as === "button" ? disabled : undefined}
      href={as === "a" ? href : undefined}
      {...rest}
    >
      {leftIcon && (
        <span className="hui-button__icon">{leftIcon}</span>
      )}

      {children && (
        <span className="hui-button__label">{children}</span>
      )}

      {rightIcon && (
        <span className="hui-button__icon">{rightIcon}</span>
      )}
    </Component>
  )
}
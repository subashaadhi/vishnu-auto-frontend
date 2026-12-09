import React from 'react';
import { Button } from '@mui/material';

/**
 * Reusable action button wrapping MUI Button with theme colors and optional icon.
 */
const AppButton = ({
  text,
  children,
  icon,
  onClick,
  color = 'primary',
  variant = 'contained',
  size = 'medium',
  disabled = false,
  type = 'button',
  sx = {},
  ...rest
}) => {
  const renderIcon = () => {
    if (!icon) return undefined;
    if (React.isValidElement(icon)) return icon;
    const IconComponent = icon;
    return <IconComponent sx={{ fontSize: '18px !important' }} />;
  };

  return (
    <Button
      type={type}
      variant={variant}
      color={color}
      size={size}
      disabled={disabled}
      disableElevation
      onClick={onClick}
      startIcon={renderIcon()}
      sx={[
        {
          fontFamily: '"Manrope", sans-serif',
          fontWeight: 600,
          textTransform: 'none',
          borderRadius: '8px',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...rest}
    >
      {text ?? children}
    </Button>
  );
};

export default AppButton;

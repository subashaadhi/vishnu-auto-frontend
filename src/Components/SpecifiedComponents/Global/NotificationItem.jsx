import React from 'react';
import { Box, Typography, ListItemButton, Avatar } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';

const TYPE_CONFIG = {
  critical: {
    bg: '#ffdad6',
    color: '#93000a',
    Icon: ErrorOutlineIcon,
  },
  warning: {
    bg: '#fef3c7',
    color: '#b45309',
    Icon: WarningAmberIcon,
  },
  info: {
    bg: '#dbe1ff',
    color: '#003ea8',
    Icon: ReceiptLongIcon,
  },
};

const formatTimestamp = (timestamp) => {
  if (!timestamp) return '';
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return String(timestamp);

  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

/**
 * Pure presentational atom for rendering a single notification row.
 */
const NotificationItem = ({
  type = 'info',
  title,
  subtitle,
  timestamp,
  onClick,
}) => {
  const { bg, color, Icon } = TYPE_CONFIG[type] || TYPE_CONFIG.info;
  const formattedTime = formatTimestamp(timestamp);

  return (
    <ListItemButton
      onClick={onClick}
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 1.5,
        px: 2,
        py: 1.5,
        borderRadius: '8px',
        transition: 'background-color 0.2s ease-in-out',
        '&:hover': {
          bgcolor: '#f3f4f5',
        },
      }}
    >
      <Avatar
        sx={{
          bgcolor: bg,
          color,
          width: 36,
          height: 36,
          flexShrink: 0,
        }}
      >
        <Icon fontSize="small" />
      </Avatar>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          minWidth: 0,
          gap: 0.25,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 1,
          }}
        >
          <Typography
            variant="body2"
            noWrap
            sx={{
              fontFamily: '"Sora", sans-serif',
              fontWeight: 600,
              fontSize: '13.5px',
              color: 'text.primary',
            }}
          >
            {title}
          </Typography>

          {formattedTime && (
            <Typography
              variant="caption"
              sx={{
                fontFamily: '"Manrope", sans-serif',
                fontSize: '11px',
                color: 'text.secondary',
                flexShrink: 0,
              }}
            >
              {formattedTime}
            </Typography>
          )}
        </Box>

        {subtitle && (
          <Typography
            variant="caption"
            sx={{
              fontFamily: '"Manrope", sans-serif',
              fontSize: '12px',
              color: 'text.secondary',
              lineHeight: 1.4,
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>
    </ListItemButton>
  );
};

export default NotificationItem;

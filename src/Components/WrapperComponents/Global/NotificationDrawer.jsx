import React from 'react';
import {
  Box,
  CircularProgress,
  Divider,
  Drawer,
  IconButton,
  List,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import RefreshIcon from '@mui/icons-material/Refresh';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import NotificationItem from '../../SpecifiedComponents/Global/NotificationItem';

/**
 * Slide-over drawer displaying notification items with loading and empty states.
 */
const NotificationDrawer = ({
  open = false,
  onClose,
  notifications = [],
  alertCount = 0,
  loading = false,
  onRefresh,
}) => {
  const hasNotifications = Array.isArray(notifications) && notifications.length > 0;
  const hasAlerts = alertCount > 0;

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: { xs: '100%', sm: 380 },
            display: 'flex',
            flexDirection: 'column',
            bgcolor: 'background.paper',
          },
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2.5,
          py: 2,
          borderBottom: '1px solid #e1e3e4',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Typography
            variant="h6"
            sx={{
              fontFamily: '"Sora", sans-serif',
              fontWeight: 700,
              fontSize: '18px',
              color: 'text.primary',
            }}
          >
            Notifications
          </Typography>

          <Box
            sx={{
              bgcolor: hasAlerts ? '#ffdad6' : '#e7e8e9',
              color: hasAlerts ? '#93000a' : '#45474c',
              px: 1,
              py: 0.25,
              borderRadius: '999px',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <Typography
              variant="caption"
              sx={{
                fontFamily: '"Manrope", sans-serif',
                fontWeight: 700,
                fontSize: '11px',
                lineHeight: 1.4,
              }}
            >
              {alertCount} {alertCount === 1 ? 'alert' : 'alerts'}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <IconButton
            onClick={onRefresh}
            disabled={loading}
            aria-label="Refresh notifications"
            size="small"
            sx={{
              color: 'text.secondary',
              borderRadius: '8px',
              '&:hover': { bgcolor: '#f3f4f5', color: 'text.primary' },
            }}
          >
            <RefreshIcon fontSize="small" />
          </IconButton>

          <IconButton
            onClick={onClose}
            aria-label="Close notifications"
            size="small"
            sx={{
              color: 'text.secondary',
              borderRadius: '8px',
              '&:hover': { bgcolor: '#f3f4f5', color: 'text.primary' },
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          bgcolor: '#f8f9fa',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {loading ? (
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              p: 3,
            }}
          >
            <CircularProgress size={28} />
          </Box>
        ) : !hasNotifications ? (
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: 1,
              p: 3,
            }}
          >
            <NotificationsNoneIcon sx={{ fontSize: 36, color: 'text.disabled' }} />
            <Typography
              variant="body2"
              sx={{
                fontFamily: '"Manrope", sans-serif',
                fontWeight: 600,
                color: 'text.secondary',
              }}
            >
              All caught up! No stock alerts.
            </Typography>
          </Box>
        ) : (
          <List disablePadding sx={{ p: 1, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            {notifications.map((item, index) => (
              <React.Fragment key={item.id ?? item._id ?? index}>
                <NotificationItem
                  type={item.type}
                  title={item.title}
                  subtitle={item.subtitle}
                  timestamp={item.timestamp}
                  onClick={item.onClick}
                />
                {index < notifications.length - 1 && <Divider component="li" sx={{ mx: 1 }} />}
              </React.Fragment>
            ))}
          </List>
        )}
      </Box>
    </Drawer>
  );
};

export default NotificationDrawer;

import React, { useState, useEffect, useCallback } from 'react';
import { Box, Typography, Badge } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import axios from 'axios';
import HeaderNotification from '../../SpecifiedComponents/Global/HeaderNotification';
import HeaderProfile from '../../SpecifiedComponents/Global/HeaderProfile';
import NotificationDrawer from './NotificationDrawer';

const parseNotificationsPayload = (data) => {
    const payload = data?.data ?? data;
    const list = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.notifications)
            ? payload.notifications
            : Array.isArray(data?.notifications)
                ? data.notifications
                : [];
    const count =
        data?.alertCount ??
        payload?.alertCount ??
        list.length;

    return { list, count };
};

const TopHeader = () => {
    const [isNotifOpen, setIsNotifOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [alertCount, setAlertCount] = useState(0);
    const [loadingNotifs, setLoadingNotifs] = useState(false);

    const fetchNotifications = useCallback(async () => {
        setLoadingNotifs(true);
        try {
            const response = await axios.get('http://localhost:5000/api/notifications');
            const { list, count } = parseNotificationsPayload(response.data);
            setNotifications(list);
            setAlertCount(count);
        } catch (error) {
            console.error(`Notifications fetch Error: ${error}`);
        } finally {
            setLoadingNotifs(false);
        }
    }, []);

    useEffect(() => {
        let isActive = true;

        const initNotifications = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/notifications');
                if (!isActive) return;
                const { list, count } = parseNotificationsPayload(response.data);
                setNotifications(list);
                setAlertCount(count);
            } catch (error) {
                console.error(`Notifications fetch Error: ${error}`);
            }
        };

        initNotifications();
        return () => {
            isActive = false;
        };
    }, []);

    const handleOpenNotifications = () => {
        setIsNotifOpen(true);
        fetchNotifications();
    };

    const today = new Date().toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    return (
        <>
            <Box
                component="header"
                sx={{
                    position: 'fixed',
                    top: 0,
                    left: '256px', // Sidebar width-ku thalli irukkanum
                    right: 0,
                    height: '64px',
                    bgcolor: 'background.paper',
                    // Slight transparent & blur effect for modern look
                    backgroundColor: 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(16px)',
                    boxShadow: '0 1px 8px rgba(0,0,0,0.04)',
                    zIndex: 40,
                    px: 3,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                {/* Left Side: Date */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
                    <CalendarTodayIcon sx={{ fontSize: '18px' }} />
                    <Typography variant="body2" sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 600 }}>
                        {today}
                    </Typography>
                </Box>

                {/* Right Side: Notification & Profile */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>

                    {/* Low stock iruntha alert kaata idhu use aagum */}
                    <Box
                        onClick={handleOpenNotifications}
                        sx={{ display: 'inline-flex', cursor: 'pointer' }}
                    >
                        <Badge
                            badgeContent={alertCount}
                            color="error"
                            invisible={alertCount === 0}
                            sx={{
                                '& .MuiBadge-badge': {
                                    top: 6,
                                    right: 6,
                                },
                            }}
                        >
                            <HeaderNotification hasUnread={false} />
                        </Badge>
                    </Box>

                    {/* Divider Line */}
                    <Box sx={{ height: '24px', width: '1px', bgcolor: '#e1e3e4' }} />

                    {/* Profile (No DB, fully static for the shop owner) */}
                    <HeaderProfile
                        name="Vishnu"
                        role="Shop Owner"
                        // Default avatar-ku oru placeholder image
                        avatarUrl="https://ui-avatars.com/api/?name=Rajesh&background=22c55e&color=fff"
                    />
                </Box>
            </Box>

            <NotificationDrawer
                open={isNotifOpen}
                onClose={() => setIsNotifOpen(false)}
                notifications={notifications}
                alertCount={alertCount}
                loading={loadingNotifs}
                onRefresh={fetchNotifications}
            />
        </>
    );
}

export default TopHeader;
import React, { useState, useEffect } from 'react';
import { Box, InputBase, Typography, Dialog, DialogContent, List, ListItemButton, ListItemText, ListItemAvatar, Avatar, Divider, CircularProgress } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import BuildIcon from '@mui/icons-material/Build';
import ReceiptIcon from '@mui/icons-material/Receipt';
import axios from 'axios';

const SearchModal = ({ open, onClose }) => {
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState([]);

    useEffect(() => {
        if (query.trim().length <= 1) return;

        let isActive = true;
        const timer = setTimeout(async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/search', {
                    params: { q: query }
                });
                if (isActive) setResults(response.data.data || []);
            } catch (error) {
                console.error(`Search fetch Error: ${error}`);
            } finally {
                if (isActive) setLoading(false);
            }
        }, 500);

        return () => {
            isActive = false;
            clearTimeout(timer);
        };
    }, [query]);

    const handleQueryChange = (e) => {
        const nextQuery = e.target.value;
        setQuery(nextQuery);
        if (nextQuery.trim().length > 1) {
            setLoading(true);
        } else {
            setResults([]);
            setLoading(false);
        }
    };

    const handleClose = () => {
        setQuery('');
        setResults([]);
        setLoading(false);
        onClose();
    }

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="sm"
            slotProps={{ paper: { sx: { borderRadius: '12px', top: 0, position: 'absolute', p: 0 } } }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', p: 2, borderBottom: '1px solid #e1e3e4' }}>
                <SearchIcon sx={{ color: 'primary.main', mr: 2 }} />
                <InputBase
                    autoFocus
                    fullWidth
                    placeholder="Type to search auto spares or bills..."
                    value={query}
                    onChange={handleQueryChange}
                    sx={{ fontSize: '16px', fontFamily: '"Manrope", sans-serif' }}
                />
                <Box sx={{ bgcolor: '#f3f4f5', px: 1, py: 0.5, borderRadius: '4px', cursor: 'pointer' }} onClick={handleClose}>
                    <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary', fontSize: '10px' }}>
                        ESC
                    </Typography>
                </Box>
            </Box>

            <DialogContent sx={{ p: 0, minHeight: '200px', bgcolor: '#f8f9fa' }}>
                {query.length === 0 ? (
                    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
                        <Typography variant="body2" color="text.secondary" sx={{ fontFamily: '"Manrope", sans-serif' }}>
                            Start typing to search...
                        </Typography>
                    </Box>
                ) : loading ? (
                    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
                        <CircularProgress size={24} />
                    </Box>
                ) : results.length > 0 ? (
                    <List sx={{ pt: 0 }}>
                        {results.map((item) => (
                            <React.Fragment key={item._id}>
                                <ListItemButton sx={{ '&:hover': { bgcolor: '#f3f4f5' } }}>
                                    <ListItemAvatar>
                                        <Avatar sx={{ bgcolor: item.type === 'spare' ? '#e0f2fe' : '#dcfce7', color: item.type === 'spare' ? '#0369a1' : '#166534' }}>
                                            {item.type === 'spare' ? <BuildIcon fontSize="small" /> : <ReceiptIcon fontSize="small" />}
                                        </Avatar>
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary={item.title}
                                        secondary={item.subtitle}
                                        primaryTypographyProps={{ sx: { fontFamily: '"Sora", sans-serif', fontWeight: 600, fontSize: '14px' } }}
                                        secondaryTypographyProps={{ sx: { fontFamily: '"Manrope", sans-serif', fontSize: '12px' } }}
                                    />
                                </ListItemButton>
                                <Divider component="li" />
                            </React.Fragment>
                        ))}
                    </List>
                ) : (
                    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
                        <Typography variant="body2" color="text.secondary" sx={{ fontFamily: '"Manrope", sans-serif' }}>
                            No results found for "{query}"
                        </Typography>
                    </Box>
                )}
            </DialogContent>
        </Dialog>
    )
}

export default SearchModal;


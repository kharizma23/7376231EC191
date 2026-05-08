import { useEffect, useMemo, useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Container,
  Divider,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Toolbar,
  Typography
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import { fetchNotifications } from './utils/notificationUtils';
import { logActivity } from './services/logger';
import NotificationCard from './components/NotificationCard';

const PAGE_SIZE = 6;
const TYPE_OPTIONS = ['All', 'Placement', 'Result', 'Event'];

function App() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await fetchNotifications();
        setNotifications(data);
        await logActivity('frontend', 'info', 'api', 'Fetched notifications');
      } catch (fetchError) {
        setError(fetchError.message || 'Unable to fetch notifications');
        await logActivity('frontend', 'warn', 'api', 'Fetch failed, switched to fallback data');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const filteredNotifications = useMemo(() => {
    const byType = typeFilter === 'All' ? notifications : notifications.filter((item) => item.type === typeFilter);
    const bySearch = byType.filter((item) => item.title.toLowerCase().includes(searchText.toLowerCase()) || item.body.toLowerCase().includes(searchText.toLowerCase()));
    return bySearch;
  }, [notifications, searchText, typeFilter]);

  const visibleNotifications = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredNotifications.slice(start, start + PAGE_SIZE);
  }, [filteredNotifications, page]);

  const topInbox = useMemo(() => notifications.filter((item) => item.priority >= 2).slice(0, 4), [notifications]);

  const totalPages = Math.max(1, Math.ceil(filteredNotifications.length / PAGE_SIZE));

  const toggleRead = (id) => {
    setNotifications((items) => items.map((item) => (item.id === id ? { ...item, read: !item.read } : item)));
  };

  const refresh = async () => {
    setPage(1);
    setLoading(true);
    try {
      const data = await fetchNotifications();
      setNotifications(data);
      await logActivity('frontend', 'info', 'api', 'Manual refresh completed');
    } catch (refreshError) {
      setError(refreshError.message || 'Unable to refresh');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f4f6f8' }}>
      <AppBar position="static" color="primary">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="h6">Campus Notifications Dashboard</Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>Priority sorting + MUI responsive frontend</Typography>
          </Box>
          <IconButton color="inherit" onClick={refresh} disabled={loading} aria-label="refresh">
            <RefreshIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card sx={{ p: 2, bgcolor: '#ffffff' }}>
              <Typography variant="h6" mb={2}>Summary</Typography>
              <Stack spacing={1}>
                <Typography>All notifications: <strong>{notifications.length}</strong></Typography>
                <Typography>Unread: <strong>{notifications.filter((item) => !item.read).length}</strong></Typography>
                <Typography>Filtered result: <strong>{filteredNotifications.length}</strong></Typography>
                <Typography>Page: <strong>{page}</strong> / {totalPages}</Typography>
              </Stack>
              <Divider sx={{ my: 2 }} />
              <Typography variant="subtitle1" mb={1}>Priority Inbox</Typography>
              <Stack spacing={1}>
                {topInbox.map((item) => (
                  <Chip key={item.id} label={`${item.type} • ${item.title}`} color={item.read ? 'default' : 'primary'} />
                ))}
                {!topInbox.length && <Typography>No priority notifications yet.</Typography>}
              </Stack>
            </Card>
          </Grid>

          <Grid item xs={12} md={8}>
            <Card sx={{ p: 2, mb: 3 }}>
              <Typography variant="h6" mb={2}>Filters</Typography>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} sm={6} md={4}>
                  <FormControl fullWidth>
                    <InputLabel id="type-filter-label">Type</InputLabel>
                    <Select labelId="type-filter-label" value={typeFilter} label="Type" onChange={(e) => setTypeFilter(e.target.value)}>
                      {TYPE_OPTIONS.map((option) => (
                        <MenuItem key={option} value={option}>{option}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={8}>
                  <TextField
                    fullWidth
                    label="Search notifications"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                  />
                </Grid>
              </Grid>
            </Card>

            <Card sx={{ p: 2 }}>
              <Typography variant="h6" mb={2}>Notifications</Typography>
              {loading ? (
                <Typography>Loading notifications...</Typography>
              ) : error ? (
                <Typography color="error">{error}</Typography>
              ) : (
                <Stack spacing={2}>
                  {visibleNotifications.map((notification) => (
                    <NotificationCard key={notification.id} notification={notification} onToggleRead={toggleRead} />
                  ))}
                  {!visibleNotifications.length && <Typography>No notifications match your filter.</Typography>}
                </Stack>
              )}

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 3 }}>
                <Button variant="contained" onClick={() => setPage((prev) => Math.max(prev - 1, 1))} disabled={page === 1 || loading}>
                  Previous
                </Button>
                <Typography>{page} / {totalPages}</Typography>
                <Button variant="contained" onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))} disabled={page === totalPages || loading}>
                  Next
                </Button>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default App;

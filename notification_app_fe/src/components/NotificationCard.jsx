import { Card, CardActions, CardContent, Chip, Divider, Stack, Typography } from '@mui/material';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import MarkEmailUnreadIcon from '@mui/icons-material/MarkEmailUnread';

const getChipColor = (type) => {
  switch (type) {
    case 'Placement':
      return 'success';
    case 'Result':
      return 'warning';
    case 'Event':
      return 'info';
    default:
      return 'default';
  }
};

function NotificationCard({ notification, onToggleRead }) {
  return (
    <Card sx={{ bgcolor: notification.read ? '#fafafa' : '#ffffff', borderLeft: `6px solid ${notification.read ? '#c6c6c6' : '#1976d2'}` }}>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
          <Typography variant="subtitle1" fontWeight={700}>{notification.title}</Typography>
          <Chip label={notification.type} color={getChipColor(notification.type)} size="small" />
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 1 }}>{notification.body}</Typography>
        <Divider sx={{ my: 1 }} />
        <Typography variant="caption" color="text.secondary">{new Date(notification.timestamp).toLocaleString()}</Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: 'space-between' }}>
        <Typography variant="caption" color={notification.read ? 'text.secondary' : 'primary'}>
          {notification.read ? 'Read' : 'Unread'} • Priority {notification.priority}
        </Typography>
        <Chip
          icon={notification.read ? <MarkEmailReadIcon /> : <MarkEmailUnreadIcon />}
          label={notification.read ? 'Mark unread' : 'Mark read'}
          onClick={() => onToggleRead(notification.id)}
          variant="outlined"
          size="small"
          sx={{ cursor: 'pointer' }}
        />
      </CardActions>
    </Card>
  );
}

export default NotificationCard;

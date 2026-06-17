import {
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import SchoolIcon from "@mui/icons-material/School";
import EventIcon from "@mui/icons-material/Event";

const typeConfig = {
  Placement: { color: "primary", icon: <WorkIcon fontSize="small" /> },
  Result: { color: "success", icon: <SchoolIcon fontSize="small" /> },
  Event: { color: "secondary", icon: <EventIcon fontSize="small" /> },
};

export function NotificationCard({ notification }) {
  const { title, message, type, date, read } = notification;
  const config = typeConfig[type] || { color: "default", icon: null };

  const formattedDate = new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Card
      variant="outlined"
      sx={{
        borderLeft: 4,
        borderColor: read ? "grey.300" : `${config.color}.main`,
        bgcolor: read ? "transparent" : "action.hover",
        transition: "box-shadow 0.2s, transform 0.2s",
        "&:hover": {
          boxShadow: 4,
          transform: "translateY(-2px)",
        },
      }}
    >
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          mb={0.5}
        >
          <Typography variant="subtitle1" fontWeight={read ? 500 : 700}>
            {title}
          </Typography>
          <Chip
            icon={config.icon}
            label={type}
            size="small"
            color={config.color}
            variant="outlined"
          />
        </Stack>
        <Typography variant="body2" color="text.secondary" mb={1}>
          {message}
        </Typography>
        <Typography variant="caption" color="text.disabled">
          {formattedDate}
        </Typography>
      </CardContent>
    </Card>
  );
}

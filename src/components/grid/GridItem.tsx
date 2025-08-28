import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

interface GridItemProps {
  title: string;
  content: string;
}

export default function GridItem({ title, content }: GridItemProps) {
  return (
    <Grid size={{ xs: 12, sm: 6 }}>
      <Paper sx={{ px: 2, py: 1, maxWidth: 500 }}>
        <Typography variant="overline">{title}</Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          {content}
        </Typography>
      </Paper>
    </Grid>
  );
}

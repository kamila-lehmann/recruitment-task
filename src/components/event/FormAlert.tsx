import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";

interface FormAlertProps {
  message: string;
  alertType: "success" | "error" | "info" | "warning";
}

export default function FormAlert({ message, alertType }: FormAlertProps) {
  return (
    <Box
      sx={{
        flexGrow: 1,
        mb: 2,
      }}
      title={`alert-${alertType}`}
    >
      <Alert severity={alertType}>{message}</Alert>
    </Box>
  );
}

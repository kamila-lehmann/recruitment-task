import Grid from "@mui/material/Grid";
import InputLabel from "@mui/material/InputLabel";
import type { PropsWithChildren } from "react";

interface FormItemProps {
  label: string;
  fieldName?: string;
}

export default function GridFormItemWrapper({
  children,
  label,
  fieldName,
}: PropsWithChildren & FormItemProps) {
  return (
    <Grid
      size={{ xs: 12, sm: 6 }}
      sx={{ display: "flex", flexDirection: "column" }}
    >
      <InputLabel sx={{ alignSelf: "flex-start" }} htmlFor={fieldName}>
        {label}
      </InputLabel>
      {children}
    </Grid>
  );
}

import { styled } from "@mui/material/styles";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { Link } from "react-router";
import EventIcon from "@mui/icons-material/Event";

const AppBar = styled(MuiAppBar)(() => ({
  borderWidth: 0,
  borderBottomWidth: 1,
  borderStyle: "solid",
  borderColor: "#fff",
  boxShadow: "none",
}));

const LogoContainer = styled("div")({
  display: "flex",
  alignItems: "center",
});

export default function Header() {
  return (
    <AppBar color="inherit" position="absolute" sx={{ displayPrint: "none" }}>
      <Toolbar sx={{ backgroundColor: "inherit" }}>
        <Stack
          direction="column"
          justifyContent="space-between"
          alignItems="center"
          sx={{
            flexWrap: "wrap",
            width: "100%",
          }}
        >
          <Stack direction="row" alignItems="center">
            <Link to="/" style={{ textDecoration: "none" }}>
              <Stack
                direction="row"
                alignItems="center"
                sx={{ marginTop: 5, color: "rgba(0, 0, 0, 0.87)" }}
              >
                <LogoContainer>
                  <EventIcon sx={{ width: 50, height: 50 }} />
                </LogoContainer>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: "500",
                    textTransform: "uppercase",
                    ml: 3,
                    whiteSpace: "nowrap",
                    lineHeight: 1,
                    letterSpacing: 0.5,
                  }}
                >
                  Kalendarz wydarzeń 2026
                </Typography>
              </Stack>
            </Link>
          </Stack>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

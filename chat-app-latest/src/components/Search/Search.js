import { styled } from "@mui/material";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: 20,
  backgroundColor:
    theme.palette.mode === "dark"
      ? "rgba(255,255,255,0.04)"
      : "rgba(0,0,0,0.04)",
  border: `1px solid ${theme.palette.divider}`,
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: "100%",
  transition: "border-color 0.2s ease",

  "&:hover": {
    borderColor: theme.palette.text.secondary,
  },
}));

export default Search;

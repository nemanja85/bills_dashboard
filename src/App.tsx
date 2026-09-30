import {
	Container,
	CssBaseline,
	ThemeProvider,
	Typography,
} from "@mui/material";
import { BillTable } from "./components/BillTable";
import { theme } from "./theme";

function App() {
	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<Container sx={{ py: 4 }}>
				<Typography
					variant="h4"
					component="h1"
					gutterBottom
					sx={{ fontWeight: "bold", color: "#1565c0" }}
				>
					Bills Information:
				</Typography>
				<BillTable />
			</Container>
		</ThemeProvider>
	);
}

export default App;

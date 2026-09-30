import StarIcon from "@mui/icons-material/Star";
import {
	Alert,
	Box,
	CircularProgress,
	Container,
	FormControl,
	IconButton,
	InputLabel,
	MenuItem,
	Paper,
	Select,
	type SelectChangeEvent,
	Tab,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Tabs,
	Typography,
} from "@mui/material";
import type React from "react";
import { Fragment, useEffect, useMemo, useState } from "react";
import { useBills } from "../hooks/useBills";
import {
	type BillFavoriteProps,
	type BillProps,
	type BillTableProps,
} from "../types";
import { BillModal } from "./BillModal";
import { Pagination } from "./Pagination";

const RECORDS_PER_PAGE = 10;

const tabsStyle = {
	borderBottom: "1px solid #2196f3",
	marginBottom: "30px",
};

const tableContainerStyle = {
	padding: 1,
	backgroundColor: "#2196f3",
	color: "#1565c0",
	marginTop: "10px",
	width: "100%",
	borderRadius: 2,
};

const headTableCell = {
	fontSize: "16px",
	fontWeight: "bold",
	letterSpacing: "0.05em",
	color: "white",
};

const bodyTableCell = {
	borderBottom: "1px solid #1883ef",
};

const menuFilter = {
	fontSize: "16px",
	fontWeight: "bold",
	backgroundColor: "#2196f3",
	color: "white",
};

const paginationContainer = {
	display: "flex",
	justifyContent: "center",
	width: "100%",
	marginTop: "50px",
};

// --- Mock API Call  ---
const mockUpdateFavoriteStatus = async (
	billNo: string,
	isFavorited: boolean,
) => {
	return new Promise<void>((resolve) => {
		setTimeout(() => {
			console.log(
				`[MOCK SERVER]: ${isFavorited ? "Un-favourite" : "Favourite"} bill with ID: ${billNo}`,
			);
			resolve();
		}, 200);
	});
};
// --- End Mock API Call ---

export const BillTable = ({ onRowClick }: BillTableProps) => {
	const { error, isLoading, data } = useBills();
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [selectedBill, setSelectedBill] = useState<BillProps | null>(null);

	const [filterStatus, setFilterStatus] = useState<string>("");
	// 0: All Bills, 1: Favorited Bills
	const [currentTab, setCurrentTab] = useState(0);
	const [currentPage, setCurrentPage] = useState(1);
	const [favoritedBills, setFavoritedBills] = useState<Set<string>>(() => {
		try {
			const storedFavorites = localStorage.getItem("favoritedBills");
			return storedFavorites ? new Set(JSON.parse(storedFavorites)) : new Set();
		} catch (e) {
			console.error("Failed to load favorited bills from localStorage", e);
			return new Set();
		}
	});

	useEffect(() => {
		try {
			localStorage.setItem(
				"favoritedBills",
				JSON.stringify(Array.from(favoritedBills)),
			);
		} catch (e) {
			console.error("Failed to save favorited bills", e);
		}
	}, [favoritedBills]);

	const handleRowClick = (bill: BillProps) => {
		setSelectedBill(bill);
		setIsModalOpen(true);
		if (onRowClick) {
			onRowClick(bill);
		}
	};

	const handleCloseModal = () => {
		setIsModalOpen(false);
		setSelectedBill(null);
	};

	const handleFilterChange = (event: SelectChangeEvent<string>) => {
		setFilterStatus(event.target.value);
		setCurrentPage(1);
	};

	const handleToggleFavorite = async ({
		event,
		billNo,
		isFavorited,
	}: BillFavoriteProps) => {
		event.stopPropagation();

		const newFavoritedBills = new Set(favoritedBills);
		if (isFavorited) {
			newFavoritedBills.delete(billNo);
		} else {
			newFavoritedBills.add(billNo);
		}

		setFavoritedBills(newFavoritedBills);

		try {
			await mockUpdateFavoriteStatus(billNo, isFavorited);
		} catch (error) {
			console.error("Failed to update favorite status:", error);
		}
	};

	const allBills = useMemo(() => {
		return data?.bills || [];
	}, [data]);

	const favoritedBillsData = useMemo(() => {
		return allBills.filter((bill) => favoritedBills.has(bill.billNo));
	}, [allBills, favoritedBills]);

	const filteredAndTabbedBills = useMemo(() => {
		let billsToDisplay: BillProps[] = [];

		if (currentTab === 0) {
			billsToDisplay = allBills;
		} else if (currentTab === 1) {
			billsToDisplay = favoritedBillsData;
		}

		if (filterStatus) {
			billsToDisplay = billsToDisplay.filter(
				(bill) => bill.status === filterStatus,
			);
		}
		return billsToDisplay;
	}, [allBills, favoritedBillsData, currentTab, filterStatus]);

	const totalBillCount = filteredAndTabbedBills.length;
	const totalPages = Math.ceil(totalBillCount / RECORDS_PER_PAGE);

	const paginatedBills = useMemo(() => {
		const startIndex = (currentPage - 1) * RECORDS_PER_PAGE;
		const endIndex = startIndex + RECORDS_PER_PAGE;
		return filteredAndTabbedBills.slice(startIndex, endIndex);
	}, [filteredAndTabbedBills, currentPage]);

	const uniqueBillStatuses = useMemo(() => {
		const statuses = new Set<string>();
		for (const bill of allBills) {
			if (bill.status) {
				statuses.add(bill.status);
			}
		}
		return Array.from(statuses).sort();
	}, [allBills]);

	const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
		setCurrentTab(newValue);
		setFilterStatus("");
		setCurrentPage(1);
	};

	const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
		setCurrentPage(value);
	};

	if (isLoading) {
		return (
			<Box
				sx={{
					display: "flex",
					justifyContent: "center",
					alignItems: "center",
					py: 8,
					gap: 2,
				}}
			>
				<CircularProgress size={32} />
				<Typography>Loading Bills...</Typography>
			</Box>
		);
	}

	if (error) {
		return (
			<Alert severity="error" sx={{ my: 3 }}>
				Error fetching bills: {error.message}
			</Alert>
		);
	}

	return (
		<Container disableGutters>
			<Box>
				<Tabs
					value={currentTab}
					onChange={handleTabChange}
					sx={{ ...tabsStyle }}
					aria-label="bill table tabs"
				>
					<Tab label="All Bills" />
					<Tab label="Favorited Bills" />
				</Tabs>
			</Box>
			<Box>
				<FormControl sx={{ my: 3, minWidth: 200 }}>
					<InputLabel id="bill-status-select-label">
						Filter by Status
					</InputLabel>
					<Select
						labelId="bill-status-select-label"
						id="bill-status-select"
						value={filterStatus}
						label="Filter by Status"
						onChange={handleFilterChange}
						sx={{
							color: "#2196f3",
							"& .MuiOutlinedInput-notchedOutline": {
								borderColor: "#2196f3",
							},
							"& .MuiSvgIcon-root": {
								color: "#2196f3",
							},
							"&:hover .MuiOutlinedInput-notchedOutline": {
								borderColor: "#2196f3",
							},
							"&.Mui-focused .MuiOutlinedInput-notchedOutline": {
								borderColor: "#2196f3",
							},
						}}
						MenuProps={{
							slotProps: {
								paper: {
									sx: { ...menuFilter },
								},
							},
						}}
					>
						<MenuItem value="">
							<em>All Statuses</em>
						</MenuItem>
						{uniqueBillStatuses.map((status) => (
							<MenuItem key={status} value={status}>
								{status}
							</MenuItem>
						))}
					</Select>
				</FormControl>
			</Box>
			<Box sx={{ ...tableContainerStyle }}>
				<TableContainer component={Paper}>
					<Table aria-label="bills table">
						<TableHead>
							<TableRow sx={{ width: "100%", backgroundColor: "#1883ef" }}>
								<TableCell sx={{ ...headTableCell }}>Icon</TableCell>
								<TableCell sx={{ ...headTableCell }}>Bill Number</TableCell>
								<TableCell sx={{ ...headTableCell }}>Bill Type</TableCell>
								<TableCell sx={{ ...headTableCell }}>Bill Status</TableCell>
								<TableCell sx={{ ...headTableCell }}>Sponsor</TableCell>
							</TableRow>
						</TableHead>
						<TableBody sx={{ cursor: "pointer" }}>
							{paginatedBills.length === 0 ? (
								<TableRow sx={{ backgroundColor: "#bce0fb" }}>
									<TableCell colSpan={5} align="center">
										<Typography variant="h6" color="error" sx={{ py: 2 }}>
											No bills to display
										</Typography>
									</TableCell>
								</TableRow>
							) : (
								paginatedBills.map((bill, index) => {
									const isFavorited = favoritedBills.has(bill.billNo);
									const sponsorsText =
										bill.sponsors
											?.map((sponsor) => sponsor.sponsor?.as?.showAs)
											.filter(Boolean)
											.join(", ") || "N/A";
									return (
										<TableRow
											sx={{
												backgroundColor: "#bce0fb",
												"&:hover": { backgroundColor: "#a8d4f7" },
											}}
											key={bill.bill_id || bill.billNo || index}
											onClick={() => handleRowClick(bill)}
										>
											<TableCell sx={{ borderBottom: "1px solid #1883ef" }}>
												<IconButton
													aria-label={`favorite-bill-${bill.billNo}`}
													onClick={(e) =>
														handleToggleFavorite({
															event: e,
															billNo: bill.billNo,
															isFavorited: isFavorited,
														})
													}
												>
													<StarIcon
														color={isFavorited ? "success" : "disabled"}
													/>
												</IconButton>
											</TableCell>
											<TableCell sx={{ ...bodyTableCell }}>
												{bill.billNo}
											</TableCell>
											<TableCell sx={{ ...bodyTableCell }}>
												{bill.billType}
											</TableCell>
											<TableCell sx={{ ...bodyTableCell }}>
												{bill.status}
											</TableCell>
											<TableCell sx={{ ...bodyTableCell }}>
												{sponsorsText}
											</TableCell>
										</TableRow>
									);
								})
							)}
						</TableBody>
					</Table>
				</TableContainer>
			</Box>
			{paginatedBills.length > 0 && (
				<Fragment>
					<Box sx={{ ...paginationContainer }}>
						<Pagination
							count={totalPages}
							page={currentPage}
							onChange={handlePageChange}
							variant="outlined"
							shape="rounded"
							color="primary"
							size="large"
						/>
					</Box>
					<BillModal
						open={isModalOpen}
						onClose={handleCloseModal}
						bill={selectedBill}
					/>
				</Fragment>
			)}
		</Container>
	);
};

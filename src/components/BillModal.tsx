import { Box, Modal, Tab, Tabs, Typography } from "@mui/material";
import type React from "react";
import { useState } from "react";
import { type BillModalProps } from "../types";

const modalStyle = {
	position: "relative" as const,
	top: "50%",
	transform: "translateY(-50%)",
	padding: 4,
	bgcolor: "#fff",
	border: "2px solid #000",
	boxShadow: 24,
	color: "#000",
	margin: "auto",
	marginTop: "20px",
	width: "55%",
	maxHeight: "80vh",
	overflowY: "auto",
};

export const BillModal = ({ open, onClose, bill }: BillModalProps) => {
	const [value, setValue] = useState(0);

	const handleChange = (_: React.SyntheticEvent, newValue: number) => {
		setValue(newValue);
	};

	if (!bill) return null;

	const act = bill.act;
	const shortTitleEn = act?.shortTitleEn || bill.billNo;
	const longTitleEn =
		act?.longTitleEn ||
		act?.shortTitleEn ||
		"No English description available.";
	const shortTitleGa = act?.shortTitleGa || act?.shortTitleEn || bill.billNo;
	const longTitleGa =
		act?.longTitleGa ||
		act?.shortTitleGa ||
		"Níl aon chur síos ar fáil i nGaeilge.";

	return (
		<Modal open={open} onClose={onClose}>
			<Box sx={{ ...modalStyle }}>
				<Tabs
					sx={{ borderBottom: "1px solid #2196f3", marginBottom: "30px" }}
					value={value}
					onChange={handleChange}
					aria-label="bill language tabs"
				>
					<Tab
						sx={{ borderRight: "1px solid #2196f3", marginRight: "5px" }}
						label="English"
					/>
					<Tab label="Gaeilge" />
				</Tabs>
				{value === 0 && (
					<Box sx={{ mt: 2 }}>
						<Typography
							variant="h6"
							component="h3"
							sx={{ color: "#1883ef", mb: 1, fontWeight: "bold" }}
						>
							{shortTitleEn}
						</Typography>
						<Typography
							variant="body1"
							component="div"
							dangerouslySetInnerHTML={{ __html: longTitleEn }}
						/>
					</Box>
				)}
				{value === 1 && (
					<Box sx={{ mt: 2 }}>
						<Typography
							variant="h6"
							component="h3"
							sx={{ color: "#1883ef", mb: 1, fontWeight: "bold" }}
						>
							{shortTitleGa}
						</Typography>
						<Typography
							variant="body1"
							component="div"
							dangerouslySetInnerHTML={{ __html: longTitleGa }}
						/>
					</Box>
				)}
			</Box>
		</Modal>
	);
};

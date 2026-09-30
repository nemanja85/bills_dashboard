import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { type BillProps } from "../types";
import { BillModal } from "./BillModal";

describe("BillModal", () => {
	const mockOnClose = vi.fn();

	const mockBill: BillProps = {
		bill_id: "3",
		billNo: "97",
		billType: "Public",
		status: "Rejected",
		sponsors: [{ sponsor: { as: { showAs: "Minister for Finance" } } }],
		limit: 50,
		act: {
			actNo: "3",
			shortTitleEn: "English Short Title of Test Bill",
			shortTitleGa: "Gaeilge Short Title of Test Bill",
			longTitleEn: "Long English description of the test bill.",
			longTitleGa: "Long Gaeilge description of the test bill.",
		},
	};

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("does not render the modal content when open prop is false", () => {
		render(<BillModal open={false} onClose={mockOnClose} bill={mockBill} />);

		expect(screen.queryByRole("presentation")).not.toBeInTheDocument();
		expect(
			screen.queryByText(mockBill.act!.shortTitleEn!),
		).not.toBeInTheDocument();
	});

	it("renders English content by default when open prop is true", () => {
		render(<BillModal open={true} onClose={mockOnClose} bill={mockBill} />);

		expect(
			screen.getByText("English Short Title of Test Bill"),
		).toBeInTheDocument();
		expect(
			screen.getByText("Long English description of the test bill."),
		).toBeInTheDocument();
	});

	it("switches to Gaeilge content when Irish tab is clicked", () => {
		render(<BillModal open={true} onClose={mockOnClose} bill={mockBill} />);

		const gaeilgeTab = screen.getByRole("tab", { name: "Gaeilge" });
		fireEvent.click(gaeilgeTab);

		expect(
			screen.getByText("Gaeilge Short Title of Test Bill"),
		).toBeInTheDocument();
		expect(
			screen.getByText("Long Gaeilge description of the test bill."),
		).toBeInTheDocument();
	});

	it("handles bill without act gracefully", () => {
		const billWithoutAct: BillProps = {
			billNo: "100",
			billType: "Private",
			status: "Current",
			sponsors: [],
		};

		render(
			<BillModal open={true} onClose={mockOnClose} bill={billWithoutAct} />,
		);

		expect(screen.getByText("100")).toBeInTheDocument();
	});
});

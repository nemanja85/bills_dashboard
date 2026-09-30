import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as useBillsModule from "../hooks/useBills";
import { type FetchedBillsData } from "../types";
import { BillTable } from "./BillTable";

vi.mock("../hooks/useBills");

const mockBillsData: FetchedBillsData = {
	head: {
		counts: {
			billCount: 2,
			resultCount: 2,
		},
	},
	bills: [
		{
			bill_id: "1",
			billNo: "101",
			billType: "Public",
			status: "Current",
			sponsors: [
				{
					sponsor: {
						as: {
							showAs: "Minister for Housing",
						},
					},
				},
			],
			act: {
				actNo: "1",
				shortTitleEn: "Housing Bill 2024",
				longTitleEn: "An Act to improve housing.",
				shortTitleGa: "Bille Tithíochta 2024",
				longTitleGa: "Acht chun tithíocht a fheabhsú.",
			},
		},
		{
			bill_id: "2",
			billNo: "102",
			billType: "Private",
			status: "Defeated",
			sponsors: [
				{
					sponsor: {
						as: {
							showAs: "Deputy Jane Doe",
						},
					},
				},
			],
			act: null,
		},
	],
};

describe("BillTable", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		localStorage.clear();
	});

	it("renders loading state when isLoading is true", () => {
		vi.spyOn(useBillsModule, "useBills").mockReturnValue({
			data: undefined,
			isLoading: true,
			error: null,
		} as unknown as ReturnType<typeof useBillsModule.useBills>);

		render(<BillTable />);
		expect(screen.getByText("Loading Bills...")).toBeInTheDocument();
	});

	it("renders error alert when error occurs", () => {
		vi.spyOn(useBillsModule, "useBills").mockReturnValue({
			data: undefined,
			isLoading: false,
			error: new Error("Network Error"),
		} as unknown as ReturnType<typeof useBillsModule.useBills>);

		render(<BillTable />);
		expect(
			screen.getByText("Error fetching bills: Network Error"),
		).toBeInTheDocument();
	});

	it("renders table with bills and sponsor information", () => {
		vi.spyOn(useBillsModule, "useBills").mockReturnValue({
			data: mockBillsData,
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof useBillsModule.useBills>);

		render(<BillTable />);
		expect(screen.getByText("101")).toBeInTheDocument();
		expect(screen.getByText("Public")).toBeInTheDocument();
		expect(screen.getByText("Current")).toBeInTheDocument();
		expect(screen.getByText("Minister for Housing")).toBeInTheDocument();

		expect(screen.getByText("102")).toBeInTheDocument();
		expect(screen.getByText("Private")).toBeInTheDocument();
		expect(screen.getByText("Defeated")).toBeInTheDocument();
		expect(screen.getByText("Deputy Jane Doe")).toBeInTheDocument();
	});

	it("opens bill modal when row is clicked", () => {
		const onRowClick = vi.fn();
		vi.spyOn(useBillsModule, "useBills").mockReturnValue({
			data: mockBillsData,
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof useBillsModule.useBills>);

		render(<BillTable onRowClick={onRowClick} />);
		fireEvent.click(screen.getByText("101"));

		expect(onRowClick).toHaveBeenCalledTimes(1);
		expect(screen.getByText("Housing Bill 2024")).toBeInTheDocument();
		expect(screen.getByText("An Act to improve housing.")).toBeInTheDocument();
	});

	it("toggles favorite status and filters favorited bills tab", async () => {
		vi.spyOn(useBillsModule, "useBills").mockReturnValue({
			data: mockBillsData,
			isLoading: false,
			error: null,
		} as unknown as ReturnType<typeof useBillsModule.useBills>);

		render(<BillTable />);

		const favoriteBtn = screen.getByLabelText("favorite-bill-101");
		fireEvent.click(favoriteBtn);

		await waitFor(() => {
			expect(localStorage.getItem("favoritedBills")).toContain("101");
		});

		const favoritedTab = screen.getByRole("tab", {
			name: "Favorited Bills",
		});
		fireEvent.click(favoritedTab);

		expect(screen.getByText("101")).toBeInTheDocument();
		expect(screen.queryByText("102")).not.toBeInTheDocument();
	});
});

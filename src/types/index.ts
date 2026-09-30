import type React from "react";

export type StatusOptions =
	| "Current"
	| "Withdrawn"
	| "Enacted"
	| "Rejected"
	| "Defeated"
	| "Lapsed";

export type ShowOptions = {
	showAs: null | string;
};

export type SponsorOptions = {
	as: ShowOptions;
};

export type SponsorElement = {
	sponsor: SponsorOptions;
};

export type Act = {
	actNo?: string;
	shortTitleEn?: string;
	longTitleEn?: string;
	shortTitleGa?: string;
	longTitleGa?: string;
};

export type BillProps = {
	bill_id?: string;
	billNo: string;
	billType: string;
	status: StatusOptions | string;
	sponsors: SponsorElement[];
	act?: Act | null;
	limit?: number;
};

export type BillCounts = {
	billCount: number;
	resultCount: number;
};

export type GetBillsResponse = {
	head: {
		counts: BillCounts;
	};
	results: {
		bill: BillProps;
	}[];
};

export type BillTableProps = {
	onRowClick?: (bill: BillProps) => void;
};

export type BillFavoriteProps = {
	event: React.MouseEvent<HTMLButtonElement>;
	billNo: string;
	isFavorited: boolean;
};

export type BillModalProps = {
	open: boolean;
	onClose: () => void;
	bill: BillProps | null;
};

export type FetchedBillsData = {
	bills: BillProps[];
	head: GetBillsResponse["head"];
};

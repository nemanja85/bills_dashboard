import {
	Pagination as MuiPagination,
	type PaginationProps as MuiPaginationProps,
} from "@mui/material";
import type React from "react";

type PaginationProps = {
	count: number;
	page: number;
	onChange: (event: React.ChangeEvent<unknown>, value: number) => void;
	variant?: MuiPaginationProps["variant"];
	shape?: MuiPaginationProps["shape"];
	color?: MuiPaginationProps["color"];
	size?: MuiPaginationProps["size"];
};

export const Pagination = ({
	count,
	variant,
	shape,
	size,
	color,
	page,
	onChange,
}: PaginationProps) => {
	return (
		<MuiPagination
			count={count}
			page={page}
			variant={variant}
			shape={shape}
			size={size}
			color={color}
			onChange={onChange}
		/>
	);
};

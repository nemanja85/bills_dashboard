import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Pagination } from "./Pagination";

describe("Pagination", () => {
	it("renders pagination with page buttons", () => {
		const handleChange = vi.fn();
		render(
			<Pagination
				count={5}
				page={1}
				onChange={handleChange}
				variant="outlined"
				shape="rounded"
				color="primary"
				size="large"
			/>,
		);

		expect(screen.getByRole("navigation")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "page 1" })).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: "Go to page 2" }),
		).toBeInTheDocument();
	});

	it("triggers onChange when a page button is clicked", () => {
		const handleChange = vi.fn();
		render(
			<Pagination
				count={5}
				page={1}
				onChange={handleChange}
				variant="outlined"
				shape="rounded"
				color="primary"
				size="large"
			/>,
		);

		fireEvent.click(screen.getByRole("button", { name: "Go to page 2" }));
		expect(handleChange).toHaveBeenCalledTimes(1);
	});
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RevisionProgress } from "./revision-progress";

describe("RevisionProgress", () => {
  it("announces that the revision is being processed", () => {
    render(<RevisionProgress />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Your request is being processed. This may take a few seconds.",
    );
    expect(screen.getByRole("status").querySelector(".revision-progress-visual")).toBeTruthy();
  });
});

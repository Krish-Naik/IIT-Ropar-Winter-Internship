import { render, screen, fireEvent } from "@testing-library/react";
import { CommentBox } from "../components/CommentBox";

test("calls onPost and clears input", () => {
  const onPost = jest.fn();

  render(<CommentBox onPost={onPost} />);

  const input = screen.getByRole("textbox");
  const button = screen.getByText("Post");

  fireEvent.change(input, { target: { value: "Hello" } });
  fireEvent.click(button);

  expect(onPost).toHaveBeenCalledWith("Hello");
  expect(input).toHaveValue("");
});

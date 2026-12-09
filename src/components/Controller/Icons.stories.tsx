import type { Meta, StoryObj } from "@storybook/react-vite";
import { Size } from "../../constants/size";
import { Platform } from "../Platform/Platform";
import { Controller } from "./Controller";

const meta = {
  title: "Driver/Controller & Platform",
  component: Controller,
  args: { controller: "WHEEL", size: Size.MEDIUM },
  argTypes: {
    controller: { control: "select", options: ["WHEEL", "CONTROLLER", "MOUSE", "KEYBOARD"] },
    size: { control: "inline-radio", options: Object.values(Size) },
  },
} satisfies Meta<typeof Controller>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SingleController: Story = {};

const CONTROLLERS = ["WHEEL", "CONTROLLER", "MOUSE", "KEYBOARD"];
const PLATFORMS = ["PC", "PS5", "XBOX SERIES", "SWITCH"];

/** Every icon at every size. Unknown values (KEYBOARD, SWITCH) fall back to their text. */
export const AllSizes: Story = {
  render: () => (
    <table style={{ borderSpacing: 16, color: "#d8d8d8" }}>
      <tbody>
        {Object.values(Size).map((size) => (
          <tr key={size}>
            <th style={{ textAlign: "left" }}>{size}</th>
            {CONTROLLERS.map((controller) => (
              <td key={controller}>
                <Controller controller={controller} size={size} />
              </td>
            ))}
            {PLATFORMS.map((platform) => (
              <td key={platform}>
                <Platform platform={platform} size={size} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};

import type { Preview } from "@storybook/react-vite";
import "bootstrap/dist/css/bootstrap.min.css";
import "../src/app/globals.css";
import "../src/i18n/config";

const preview: Preview = {
  parameters: {
    a11y: {
      test: "error",
    },
    layout: "fullscreen",
  },
};

export default preview;

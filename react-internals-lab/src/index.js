import ReactDOM from "react-dom/client";
import ManualDiff from "./manual-diff.js";
import KeyMisuse from "./key-misuse.js";
import MemoExample from "./memo-example.js";

const manualDiffRoot = ReactDOM.createRoot(
  document.getElementById("manual-diff-root"),
);
manualDiffRoot.render(<ManualDiff />);

const keyMisuseRoot = ReactDOM.createRoot(
  document.getElementById("key-misuse-root"),
);
keyMisuseRoot.render(<KeyMisuse />);

const memoExampleRoot = ReactDOM.createRoot(
  document.getElementById("memo-example-root"),
);
memoExampleRoot.render(<MemoExample />);

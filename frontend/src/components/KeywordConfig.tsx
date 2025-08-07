import React, { useState } from "react";
import { Setting } from "../types";
import { setSetting } from "../api";

export default function KeywordConfig({
  settings,
  onChange,
}: {
  settings: Setting[];
  onChange: () => void;
}) {
  const current = settings.find((s) => s.key === "keywords")?.value || "";
  const [value, setValue] = useState(current);

  const handleSave = async () => {
    await setSetting("keywords", value);
    onChange();
  };

  return (
    <div>
      <h2>Keywords</h2>
      <input
        type="text"
        style={{ width: 400 }}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="comma separated, e.g. autó, ház"
      />
      <button onClick={handleSave}>Save</button>
      <div>
        <small>Case-insensitive, substring match. Separate multiple by comma.</small>
      </div>
    </div>
  );
}
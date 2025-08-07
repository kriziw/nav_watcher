import React, { useEffect, useState } from "react";
import {
  getSettings,
  setSetting,
  getHistory,
  getErrors,
  clearErrors,
} from "./api";
import { AuctionItem, ErrorLog, Setting } from "./types";
import KeywordConfig from "./components/KeywordConfig";
import WebhookConfig from "./components/WebhookConfig";
import PollingConfig from "./components/PollingConfig";
import PruneConfig from "./components/PruneConfig";
import HistoryTable from "./components/HistoryTable";
import ErrorLogComponent from "./components/ErrorLog";

const App: React.FC = () => {
  const [settings, setSettings] = useState<Setting[]>([]);
  const [history, setHistory] = useState<AuctionItem[]>([]);
  const [errors, setErrors] = useState<ErrorLog[]>([]);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    getSettings().then(setSettings);
    getHistory().then(setHistory);
    getErrors().then(setErrors);
  }, [refresh]);

  const handleUpdate = () => setRefresh((r) => !r);

  return (
    <div style={{ maxWidth: 1100, margin: "auto", padding: "2em" }}>
      <h1>Auction Monitor Config</h1>
      <KeywordConfig settings={settings} onChange={handleUpdate} />
      <WebhookConfig settings={settings} onChange={handleUpdate} />
      <PollingConfig settings={settings} onChange={handleUpdate} />
      <PruneConfig settings={settings} onChange={handleUpdate} />
      <h2>History</h2>
      <HistoryTable items={history} />
      <h2>Error Log</h2>
      <ErrorLogComponent errors={errors} onClear={async () => {
        await clearErrors();
        handleUpdate();
      }} />
    </div>
  );
};

export default App;
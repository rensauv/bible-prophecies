(() => {
  "use strict";
  const endpoint = "https://gmyefavemduhoyejorci.supabase.co/rest/v1/rpc/record_statistic";
  const publicKey = "sb_publishable_NbtU0PmSSPPHsyckZyn01Q_KmmopoMu";
  const enabled = location.protocol === "https:" &&
    ["144000.ca", "www.144000.ca"].includes(location.hostname) &&
    navigator.globalPrivacyControl !== true && navigator.doNotTrack !== "1";

  function record(event, item) {
    if (!enabled) return;
    fetch(endpoint, {
      method: "POST",
      headers: { apikey: publicKey, "Content-Type": "application/json" },
      body: JSON.stringify({ p_event_type: event, p_item: item, p_source: "website" }),
      credentials: "omit",
      referrerPolicy: "no-referrer",
      keepalive: true
    }).catch(() => {});
  }

  window.BibleStatistics = {
    download(id) {
      if (/^[a-z0-9-]{1,64}$/.test(id)) record("bible_download", id);
    }
  };

  const path = location.pathname.replace(/\/index\.html?$/i, "/");
  record("page_view", path);
})();

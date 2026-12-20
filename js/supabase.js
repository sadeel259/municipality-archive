(function () {
  const SUPABASE_URL = "https://tyujfqgapqrqrnzxowhm.supabase.co";
  const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";
  const CLOUD_AREAS = ["الريان", "كريمة", "أبو سيدو"];

  window.SUPABASE_URL = SUPABASE_URL;
  window.SUPABASE_ANON_KEY = SUPABASE_ANON_KEY;
  window.CLOUD_AREAS = CLOUD_AREAS;

  let client = null;
  try {
    if (
      window.supabase &&
      typeof window.supabase.createClient === "function" &&
      SUPABASE_URL &&
      SUPABASE_ANON_KEY &&
      !SUPABASE_ANON_KEY.includes("YOUR_SUPABASE")
    ) {
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
  } catch (_) {
    client = null;
  }

  window.sb = client;

  window.safeStorageGet = function (key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  };

  window.safeStorageSet = function (key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (_) {
      return false;
    }
  };
})();
(function () {
  const DB_NAME = "ReqSupportAppDB";
  const DB_VERSION = 1;
  const STORE_SURVEYS = "surveys";
  const STORE_SETTINGS = "settings";
  const SETTINGS_KEY = "app_settings";

  function openDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("お使いのブラウザは IndexedDB に対応していません。"));
        return;
      }
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORE_SURVEYS)) {
          db.createObjectStore(STORE_SURVEYS, { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains(STORE_SETTINGS)) {
          db.createObjectStore(STORE_SETTINGS, { keyPath: "key" });
        }
      };

      request.onsuccess = (event) => resolve(event.target.result);
      request.onerror = (event) =>
        reject(event.target.error || new Error("IndexedDB を開けませんでした。"));
    });
  }

  function getAllSurveys(db) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SURVEYS, "readonly");
      const store = tx.objectStore(STORE_SURVEYS);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error || new Error("質問集の読み込みに失敗しました。"));
    });
  }

  function getSettings(db) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SETTINGS, "readonly");
      const store = tx.objectStore(STORE_SETTINGS);
      const req = store.get(SETTINGS_KEY);
      req.onsuccess = () => resolve(req.result ? req.result.value : null);
      req.onerror = () => reject(req.error || new Error("設定の読み込みに失敗しました。"));
    });
  }

  function putSurvey(db, survey) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SURVEYS, "readwrite");
      const store = tx.objectStore(STORE_SURVEYS);
      const req = store.put(survey);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error || new Error("質問集の保存に失敗しました。"));
    });
  }

  function deleteSurveyById(db, id) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SURVEYS, "readwrite");
      const store = tx.objectStore(STORE_SURVEYS);
      const req = store.delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error || new Error("質問集の削除に失敗しました。"));
    });
  }

  function putSettings(db, settings) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_SETTINGS, "readwrite");
      const store = tx.objectStore(STORE_SETTINGS);
      const req = store.put({ key: SETTINGS_KEY, value: settings });
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error || new Error("設定の保存に失敗しました。"));
    });
  }

  async function boot() {
    let db = null;
    let surveys = [];
    let settings = null;
    let storageError = null;

    try {
      db = await openDB();
      surveys = await getAllSurveys(db);
      settings = await getSettings(db);
    } catch (err) {
      storageError =
        "ローカルデータベース (IndexedDB) を利用できないため、データは保存されません。" +
        (err && err.message ? " (" + err.message + ")" : "");
    }

    const app = Elm.Main.init({
      node: document.getElementById("app"),
      flags: {
        surveys: surveys,
        settings: settings,
        storageError: storageError
      }
    });

    app.ports.saveSurvey.subscribe(async (survey) => {
      if (!db) {
        app.ports.onStorageError.send("データベースに接続されていないため保存できません。");
        return;
      }
      try {
        await putSurvey(db, survey);
      } catch (err) {
        app.ports.onStorageError.send("保存に失敗しました: " + (err.message || err));
      }
    });

    app.ports.deleteSurvey.subscribe(async (id) => {
      if (!db) return;
      try {
        await deleteSurveyById(db, id);
      } catch (err) {
        app.ports.onStorageError.send("削除に失敗しました: " + (err.message || err));
      }
    });

    app.ports.saveSettings.subscribe(async (newSettings) => {
      if (!db) return;
      try {
        await putSettings(db, newSettings);
      } catch (err) {
        app.ports.onStorageError.send("設定の保存に失敗しました: " + (err.message || err));
      }
    });

    app.ports.copyToClipboard.subscribe(async (text) => {
      try {
        await navigator.clipboard.writeText(text);
        app.ports.onToast.send("クリップボードにコピーしました。");
      } catch (err) {
        app.ports.onStorageError.send("クリップボードへのコピーに失敗しました。手動でコピーしてください。");
      }
    });
  }

  boot();
})();

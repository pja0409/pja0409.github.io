const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(expanded));
    navigation.classList.toggle('is-open', expanded);
    menuButton.textContent = expanded ? 'Close' : 'Menu';
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      menuButton.click();
      menuButton.focus();
    }
  });
}
const filterButtons = document.querySelectorAll('.filter-button');
const papers = document.querySelectorAll('.publication-list .paper');
const resultLabel = document.querySelector('.filter-results');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filterButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let visible = 0;
    papers.forEach(paper => {
      paper.hidden = category !== 'all' && paper.dataset.category !== category;
      if (!paper.hidden) visible += 1;
    });
    if (resultLabel) resultLabel.textContent = `${visible} research contribution${visible === 1 ? '' : 's'}`;
  });
});

const cvPanel = document.querySelector('[data-cv-panel]');
if (cvPanel) {
  const uploadButton = cvPanel.querySelector('[data-cv-upload]');
  const fileInput = cvPanel.querySelector('[data-cv-input]');
  const downloadLink = cvPanel.querySelector('[data-cv-download]');
  const fileName = cvPanel.querySelector('[data-cv-name]');
  const status = cvPanel.querySelector('[data-cv-status]');
  let currentObjectUrl;
  let database;
  const showStatus = (message, error = false) => {
    status.textContent = message;
    status.classList.toggle('is-error', error);
  };
  const selectFile = file => {
    if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
    currentObjectUrl = URL.createObjectURL(file.blob || file);
    downloadLink.href = currentObjectUrl;
    downloadLink.download = file.name;
    fileName.textContent = file.name;
  };
  const openDatabase = () => new Promise((resolve, reject) => {
    const request = indexedDB.open('jian-park-cv', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('files');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('Browser storage is unavailable.'));
  });
  const readSavedFile = db => new Promise((resolve, reject) => {
    const request = db.transaction('files', 'readonly').objectStore('files').get('cv');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  const saveFile = (db, file) => new Promise((resolve, reject) => {
    const transaction = db.transaction('files', 'readwrite');
    transaction.objectStore('files').put({name: file.name, blob: file}, 'cv');
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
  uploadButton.disabled = true;
  (async () => {
    try {
      database = await openDatabase();
      database.onversionchange = () => database.close();
      const savedFile = await readSavedFile(database);
      if (savedFile?.blob instanceof Blob && savedFile.name) {
        selectFile(savedFile);
        showStatus('Your CV is saved in this browser and ready to download.');
      }
    } catch {
      showStatus('The original résumé is available. Uploads will be available for this visit only.');
    } finally {
      uploadButton.disabled = false;
    }
  })();
  uploadButton.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files?.[0];
    fileInput.value = '';
    if (!file) return;
    if (!/\.(pdf|docx?|png|jpe?g)$/i.test(file.name)) {
      showStatus('Choose a PDF, Word, PNG, or JPG file. Your current CV is unchanged.', true);
      return;
    }
    if (file.size > 10 * 1024 * 1024 || file.size === 0) {
      showStatus('Choose a non-empty file up to 10 MB. Your current CV is unchanged.', true);
      return;
    }
    uploadButton.disabled = true;
    try {
      selectFile(file);
      if (!database) throw new Error('Browser storage is unavailable.');
      await saveFile(database, file);
      showStatus('Your CV is saved in this browser and ready to download.');
    } catch {
      showStatus('Your selected CV is ready to download for this visit, but could not be saved in this browser.');
    } finally {
      uploadButton.disabled = false;
    }
  });
  window.addEventListener('pagehide', event => {
    if (!event.persisted && currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
  });
}

document.addEventListener("DOMContentLoaded", () => {

  const settings = {
    systemName: document.getElementById("systemName"),
    timeZone: document.getElementById("timeZone"),
    publicRegistration: document.getElementById("publicRegistration"),
    newItemNotif: document.getElementById("newItemNotif"),
    matchAlerts: document.getElementById("matchAlerts"),
    adminEmail: document.getElementById("adminEmail")
  };

  // Load saved settings
  Object.keys(settings).forEach(key => {
    const saved = localStorage.getItem(key);
    if (saved !== null) {
      if (settings[key].type === "checkbox") {
        settings[key].checked = saved === "true";
      } else {
        settings[key].value = saved;
      }
    }
  });

  // Save on change
  Object.keys(settings).forEach(key => {
    settings[key].addEventListener("change", () => {
      const value = settings[key].type === "checkbox"
        ? settings[key].checked
        : settings[key].value;
      localStorage.setItem(key, value);
    });
  });

});

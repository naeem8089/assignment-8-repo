const getStoredApp = () => {
    const storedSTR = localStorage.getItem("Instal");
    if (storedSTR) {
        try {
            return JSON.parse(storedSTR).map(id => parseInt(id, 10));
        } catch {
            return [];
        }
    } else {
        return [];
    }
};

const addToStored = (appId) => {
    const storedData = getStoredApp();
    const numericId = parseInt(appId, 10);

    if (storedData.includes(numericId)) {
        return false; // already installed
    } else {
        storedData.push(numericId);
        localStorage.setItem("Instal", JSON.stringify(storedData));
        return true; // successfully installed
    }
};

const removeFromStored = (appId) => {
    const storedData = getStoredApp();
    const numericId = parseInt(appId, 10);

    const updatedData = storedData.filter(id => id !== numericId);
    localStorage.setItem("Instal", JSON.stringify(updatedData));
    return updatedData;
};

export { addToStored, getStoredApp, removeFromStored };
